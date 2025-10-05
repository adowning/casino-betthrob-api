
import { Hono } from 'hono';

// auth
import authV2 from '@middlewares/auth.v2';

// controller
import { agPayin, agpayinCallback, agpayoutCallback } from '@main/controllers/ag-pay.controller.v2';

const agPay = new Hono();

agPay.post('/deposit', authV2, agPayin);
agPay.post('/payin-callback', agpayinCallback);
agPay.post('/payout-callback', agpayoutCallback);

export default agPay;
