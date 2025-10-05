
import httpStatus from 'http-status';
import { Context } from 'hono';
import * as UAParser from 'ua-parser-js';
// utils
import ApiError from '@utils/ApiError';
import catchAsyncV2 from '@utils/catchAsync.v2';
import { getGeoInfo } from '@utils/getCountry';
import { getIpAddress } from '@utils/utils.v2';
// service
import userService from '@main/services/user.service';
import passwordLogService from '@main/services/password-log.service';
import config from '@config/index';

export const createUser = catchAsyncV2(async (c: Context) => {
    const userData = await c.req.json();
    if (await userService.getUserByUsername(userData.username)) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Username already taken.');
    }

    const user = await userService.createUser(userData);
    return c.json(user, httpStatus.CREATED);
});

export const getUser = catchAsyncV2(async (c: Context) => {
    const { userId } = c.req.param();

    const user = await userService.getUserById(userId);
    if (user) {
        return c.json(user);
    }

    throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
});

export const getUserCount = catchAsyncV2(async (c: Context) => {
    const count = await userService.getUserCount();
    return c.json(count);
});

export const getUsers = catchAsyncV2(async (c: Context) => {
    const users = await userService.getUsers(await c.req.json());

    return c.json(users);
});

export const updateUser = catchAsyncV2(async (c: Context) => {
    const { userId } = c.req.param();
    const updateData = await c.req.json();

    const user = await userService.getUserById(userId);
    if (!user) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'User not found');
    }

    if (updateData.username) {
        if (await userService.usernameTaken(updateData.username, userId)) {
            throw new ApiError(httpStatus.BAD_REQUEST, 'Username already taken');
        }
    }
    const updatedUser = await userService.patchUpdate({ _id: userId }, updateData);
    return c.json(updatedUser);
});

export const blockUser = catchAsyncV2(async (c: Context) => {
    const { userId, status } = await c.req.json();

    const updatedUser = await userService.patchUpdate({ _id: userId }, { status });
    return c.json(updatedUser);
});

export const updatePassword = catchAsyncV2(async (c: Context) => {
    const { userId } = c.req.param();
    const user = await userService.getUserById(userId);
    if (!user) {
        throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
    }

    const updated = await userService.updatePassword(userId, (await c.req.json()).password);

    const userIp = getIpAddress(c);

    const userAgent = c.req.header('user-agent');
    const parser = new UAParser.UAParser(userAgent);
    const result = parser.getResult();

    const country = {
        code: 'Unknown',
        name: 'Unknown'
    };

    if (userIp) {
        const { data } = await getGeoInfo(userIp);
        country.code = data.countryCode;
        country.name = data.country;
    }
    await passwordLogService.createPasswordLog({
        userId: userId,
        actorId: String(c.get('user')._id),
        ip: userIp,
        userAgent,
        device: result.device.type || 'desktop',
        os: result.os.name + ' ' + result.os.version,
        browser: result.browser.name + ' ' + result.browser.version,
        country
    });

    return c.json({ status: !!updated });
});

export const updateAdminPassword = catchAsyncV2(async (c: Context) => {
    const { oldPassword, newPassword, adminCode } = await c.req.json();
    const user = c.get('user');
    if (!(await user.isPasswordMatch(oldPassword))) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Current password is incorrect');
    }

    if (adminCode !== config.adminCode) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Admin code is wrong');
    }
    await userService.updatePassword(String(user._id), newPassword);

    const userIp = getIpAddress(c);

    const userAgent = c.req.header('user-agent');
    const parser = new UAParser.UAParser(userAgent);
    const result = parser.getResult();

    const country = {
        code: 'Unknown',
        name: 'Unknown'
    };

    if (userIp) {
        const { data } = await getGeoInfo(userIp);
        country.code = data.countryCode;
        country.name = data.country;
    }
    await passwordLogService.createPasswordLog({
        userId: String(user._id),
        actorId: String(user._id),
        ip: userIp,
        userAgent,
        device: result.device.type || 'desktop',
        os: result.os.name + ' ' + result.os.version,
        browser: result.browser.name + ' ' + result.browser.version,
        country
    });

    return c.json(null, httpStatus.NO_CONTENT);
});

export const updateUserStatus = catchAsyncV2(async (c: Context) => {
    const { userId, status } = await c.req.json();
    const user = await userService.getUserById(userId);
    if (!user) {
        throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
    }

    const updated = await userService.patchUpdate({ _id: userId }, { status });
    return c.json(updated);
});
