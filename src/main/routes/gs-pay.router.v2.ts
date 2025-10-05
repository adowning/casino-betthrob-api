
import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';

// auth
import authV2 from '@middlewares/auth.v2';

// zod
import VSchema from '@main/validators/gs-pay.zod';

// controller
import { gsDeposit, gsDepositCallback, gsWithdrawCallback } from '@main/controllers/gs-pay.controller.v2';

const gsPay = new Hono();

gsPay.post('/deposit', authV2, zValidator('json', VSchema.gsDeposit), gsDeposit);
gsPay.post('/deposit-callback', gsDepositCallback);
gsPay.post('/withdraw-callback', gsWithdrawCallback);

export default gsPay;
