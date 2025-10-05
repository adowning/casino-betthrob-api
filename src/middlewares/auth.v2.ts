
import { Context, Next } from 'hono';
import moment from 'moment';
import HttpStatusCodes from 'http-status';
// config
import config from '@config/index';
// utils
import ApiError from '@utils/ApiError';
// service
import userService from '@main/services/user.service';
import sessionService from '@main/services/session.service';

const authV2 = async (c: Context, next: Next) => {
    const error = () => {
        throw new ApiError(HttpStatusCodes.UNAUTHORIZED, 'Please authenticate');
    }

    const header = c.req.header('authorization') || '';
    const token = header.split(/\s+/).pop() || '';

    if (!token) {
        return error();
    }
    const session = await sessionService.getSession(token);

    if (!session) {
        return error();
    }
    if (new Date(session.expiredTime) > new Date()) {
        const expiredTime = moment().add(config.jwt.accessExpirationMinutes, 'minutes').toDate();

        await sessionService.updateSession(String(session._id), { expiredTime });

        const authUser = await userService.getUserById(String(session.userId));
        if (authUser) {
            c.set('user', authUser);
        } else {
            await (global as any).redis.del(`${session.userId}-info`);
            return error();
        }

        await next();
    } else {
        await sessionService.deleteSession(String(session.userId));
        return error();
    }
};

export default authV2;
