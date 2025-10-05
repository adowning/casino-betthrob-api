
import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';

// auth
import authV2 from '@middlewares/auth.v2';

// zod
import VSchema from '@main/validators/withdraw.zod';

// controller
import {
    adminWithdraw,
    approveWithdraw,
    createWithdraw,
    declineWithdraw,
    getPendingWithdaw,
    getWithdrawItem,
    getWithdraws
} from '@main/controllers/withdraw.controller.v2';

const withdraw = new Hono();

withdraw.use('*', authV2);

withdraw.post('/', zValidator('json', VSchema.createWithdraw), createWithdraw);
withdraw.get('/pending', getPendingWithdaw);
withdraw.post('/list', zValidator('json', VSchema.getWithdraws), getWithdraws);
withdraw.post('/item', zValidator('json', VSchema.getWithdrawItem), getWithdrawItem);
withdraw.post('/approve', zValidator('json', VSchema.approveWithdraw), approveWithdraw);
withdraw.post('/decline', zValidator('json', VSchema.declineWithdraw), declineWithdraw);
withdraw.post('/admin-withdraw', zValidator('json', VSchema.adminWithdraw), adminWithdraw);

export default withdraw;
