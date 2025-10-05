
import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';

// auth
import authV2 from '@middlewares/auth.v2';

// zod
import VSchema from '@main/validators/nowpay.zod';

// controller
import {
    createPayment,
    loadCurrency,
    getCurrency,
    depositCallback,
    getNowpayCurrency,
    updateNowpayCurrency,
    getWithdrawableCurrency,
    withdrawCallback,
    updateＣurrency
} from '@main/controllers/nowpay.controller.v2';

const nowpay = new Hono();

nowpay.get('/get-currency', loadCurrency);
nowpay.post('/get-currency', authV2, zValidator('json', VSchema.getNowpayCurrency), getNowpayCurrency);
nowpay.get('/currency', getCurrency);
nowpay.post('/deposit', authV2, createPayment);
nowpay.post('/deposit-callback', depositCallback);
nowpay.post('/withdraw-callback', withdrawCallback);
nowpay.post('/get-withdraw-currency', authV2, zValidator('json', VSchema.getＷithdrawＣurrency), getWithdrawableCurrency);

nowpay.patch('/status/:currencyId', authV2, zValidator('param', VSchema.currencyId), zValidator('json', VSchema.updateＣurrency), updateＣurrency);

nowpay.patch('/:nowpayId', authV2, zValidator('param', VSchema.nowpayId), zValidator('json', VSchema.updateCurrency), updateNowpayCurrency);

export default nowpay;
