
import httpStatus from 'http-status';
import { Context } from 'hono';
// utils
import ApiError from '@utils/ApiError';
import catchAsyncV2 from '@utils/catchAsync.v2';
// service
import affiliateService from '@main/services/affiliate.service';
import userService from '@main/services/user.service';
import settingService from '@main/services/setting.service';

export const updatePassword = catchAsyncV2(async (c: Context) => {
    const { oldPassword, newPassword } = await c.req.json();
    const affiliate = c.get('affiliate');
    if (!(await affiliate.isPasswordMatch(oldPassword))) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Current password is incorrect');
    }
    await affiliateService.updatePassword(String(affiliate._id), newPassword);
    return c.json(null, httpStatus.NO_CONTENT);
});

export const updateAffiliate = catchAsyncV2(async (c: Context) => {
    const data = await c.req.json();
    const affiliateId = c.get('affiliate')._id;

    if (await affiliateService.emailTaken(data.email, affiliateId)) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Email already exist');
    }
    if (await affiliateService.usernameTaken(data.username, affiliateId)) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Username already exist');
    }
    const affiliate = await affiliateService.patchUpdate({ _id: affiliateId }, data);
    return c.json(affiliate);
});

export const referralCount = catchAsyncV2(async (c: Context) => {
    const affiliateId = c.get('affiliate')._id;

    const affiliates = await affiliateService.getAffiliateByparentId(affiliateId);
    const users = await userService.getUserByinvitorId(affiliateId);
    const activeAffiliates = affiliates.filter((a) => a.status === 'active').length;
    const activeUsers = users.filter((u) => u.status === 'active').length;

    const affiliate = {
        all: affiliates.length,
        active: activeAffiliates,
        inactive: affiliates.length - activeAffiliates
    };

    const user = {
        all: users.length,
        active: activeUsers,
        inactive: users.length - activeUsers
    };

    return c.json({ affiliate, user });
});

export const getDashboard = catchAsyncV2(async (c: Context) => {
    const affiliateId = c.get('affiliate')._id;
    const duration = c.req.query('duration') || 'all';

    const dashboard = await affiliateService.getDashboard({
        parentId: String(affiliateId),
        duration: String(duration)
    });
    const user = await userService.getAffiliateUsers({
        parentId: String(affiliateId),
        duration: String(duration)
    });
    const data: any = { user };
    dashboard.forEach((d) => {
        data[d._id] = d.count;
    });
    return c.json(data);
});

export const getDashboardAnalysis = catchAsyncV2(async (c: Context) => {
    const affiliateId = c.get('affiliate')._id;
    const data = await affiliateService.getAnalysis(affiliateId, await c.req.json());

    const setting = await settingService.getSetting();

    const result = {};

    for (const type of ['win', 'bet']) {
        const entry = data[type];
        let sum = 0;
        for (const currency in entry) {
            const amount = entry[currency];
            const rate = setting.rates[currency];
            sum += amount * rate;
        }
        result[type] = sum;
    }
    return c.json(result);
});

export const getDashboardChildren = catchAsyncV2(async (c: Context) => {
    const affiliateId = c.get('affiliate')._id;
    const data = await affiliateService.getDashboardChildren(affiliateId, await c.req.json());
    return c.json(data);
});

export const getChildrenAffiliate = catchAsyncV2(async (c: Context) => {
    const affiliateId = c.get('affiliate')._id;
    const data = await affiliateService.getChildrenAffiliate(String(affiliateId), await c.req.json());
    return c.json(data);
});

export const getAffiliateUsers = catchAsyncV2(async (c: Context) => {
    const affiliateId = c.get('affiliate')._id;
    const data = await affiliateService.getAffiliateUsers(String(affiliateId), await c.req.json());
    return c.json(data);
});

export const getTreeAffiliate = catchAsyncV2(async (c: Context) => {
    const affiliateId = c.get('affiliate')._id;
    const data = await affiliateService.getTreeAffiliate(String(affiliateId));
    return c.json(data);
});

export const getCommission = catchAsyncV2(async (c: Context) => {
    const setting = await settingService.getSetting();
    return c.json(setting.commission);
});

export const updateCommission = catchAsyncV2(async (c: Context) => {
    const setting = await settingService.updateSetting({ commission: await c.req.json() });
    return c.json(setting.commission);
});
