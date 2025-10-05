
import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';

// auth
import authV2 from '@middlewares/auth.v2';

// zod
import VSchema from '@main/validators/user.zod';

// controller
import {
    getUser,
    createUser,
    updateUser,
    updatePassword,
    updateUserStatus,
    getUsers,
    getUserCount,
    blockUser,
    updateAdminPassword
} from '@main/controllers/user.controller.v2';

const user = new Hono();

user.use('*', authV2);

user.post('/', zValidator('json', VSchema.createUser), createUser);

user.get('/users-count', getUserCount);
user.post('/get-users', zValidator('json', VSchema.getUsers), getUsers);
user.patch('/block', zValidator('json', VSchema.blockUser), blockUser);
user.post('/admin-password', zValidator('json', VSchema.updateAdminPassword), updateAdminPassword);

user.get('/:userId', zValidator('param', VSchema.userId), getUser);
user.put('/:userId', zValidator('param', VSchema.userId), zValidator('json', VSchema.updateUser), updateUser);
user.patch('/:userId', zValidator('param', VSchema.userId), zValidator('json', VSchema.updateUserStatus), updateUserStatus);

user.patch('/:userId/password', zValidator('param', VSchema.userId), zValidator('json', VSchema.updatePassword), updatePassword);

export default user;
