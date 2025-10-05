
import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';

// auth
import authV2 from '@middlewares/auth.v2';
import affiliateAuthV2 from '@middlewares/affiliate-auth.v2';

// zod
import VSchema from '@main/validators/auth.zod';

// controller
import {
    adminLogin,
    logout,
    me,
    login,
    register,
    affiliateLogin,
    affiliateRegister,
    affiliateMe,
    affiliateLogout
} from '@main/controllers/auth.controller.v2';

const auth = new Hono();

auth.post('/admin-login', zValidator('json', VSchema.login), adminLogin);
auth.post('/logout', authV2, logout);
auth.get('/me', authV2, me);

auth.post('/login', zValidator('json', VSchema.login), login);
auth.post('/register', zValidator('json', VSchema.register), register);

auth.post('/affiliate/login', zValidator('json', VSchema.login), affiliateLogin);
auth.post('/affiliate/register', zValidator('json', VSchema.affiliateRegister), affiliateRegister);
auth.post('/affiliate/logout', affiliateAuthV2, affiliateLogout);
auth.get('/affiliate/me', affiliateAuthV2, affiliateMe);

export default auth;
