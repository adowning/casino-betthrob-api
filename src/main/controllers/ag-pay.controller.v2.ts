
import axios from 'axios';
import crypto from 'crypto';
import httpStatus from 'http-status';
import { Context } from 'hono';
// utils
import ApiError from '@utils/ApiError';
import catchAsyncV2 from '@utils/catchAsync.v2';
// config
import config from '@config/index';
// services
import userService from '@main/services/user.service';
import balanceService from '@main/services/balance.service';
import currencyService from '@main/services/currency.service';
import transactionService from '@main/services/transaction.service';
import playerBonusService from '@main/services/player-bonus.service';
import depositService from '@main/services/deposit.service';
import agPayService from '@main/services/ag-pay.service';
import bonusService from '@main/services/bonus.service';
import withdrawService from '@main/services/withdraw.service';

function hmacSHA256Sign(random: number) {
    const input = `${random}${config.agPay.sn}${config.agPay.secretKey}`;
    const hash = crypto.createHash('md5');
    hash.update(input);
    return hash.digest('hex');
}

const getDepositStatus = (status: number) => {
    switch (status) {
        case 0:
        case 6:
            return 'process';
        case 1:
            return 'success';
        case 2:
        case 3:
        case 4:
        case 5:
            return 'failed';
    }
};

const getWithdrawStatus = (status: number) => {
    switch (status) {
        case 0:
        case 6:
            return 'process';
        case 1:
            return 'success';
        case 2:
        case 3:
        case 4:
        case 5:
            return 'failed';
    }
};

export const agPayin = catchAsyncV2(async (c: Context) => {
    try {
        const user = c.get('user');
        const userId = user._id;
        const currencyId = user.currencyId;
        const { amount } = await c.req.json();
        const userCurrency = await currencyService.getCurrencyById(currencyId);

        const transactionId = new Date().valueOf().toString();
        const random = Math.floor(Math.random() * 10) + 1;
        const sign = hmacSHA256Sign(random);

        const bodyData = {
            amount,
            notifyUrl: 'https://betthrob.com/api/ag-pay/payin-callback',
            merchantOrderId: transactionId,
            merchantUserId: config.agPay.merchantName,
            currencyCode: 'BR_BRL'
        };
        const response = await axios.post(`${config.agPay.host}/open/agpay/v2/payment/order/create`, bodyData, {
            headers: {
                sn: config.agPay.sn,
                random,
                sign
            }
        });
        const data = response.data;

        console.log('---ag pay response start--');
        console.log(data);
        console.log('---ag pay response end--');

        if (data.success) {
            const depositData = {
                userId,
                currencyId,
                currency: userCurrency.name,
                amount: amount,
                status: 'pending',
                payinType: 'agpayment',
                description: '',
                gatewayOrderId: data.data.merchantOrderId,
                data: {
                    agpayUrl: data.data.payUrl,
                    agpayQR: data.data.qrcodeRaw
                }
            };
            const deposit = await depositService.createDeposit(depositData);

            await agPayService.createAgPayin({ ...data.data, userId, depositId: deposit._id });
            const pendingDeposit = await depositService.getPendingDeposit(userId);
            return c.json({ status: true, pendingDeposit });
        } else {
            return c.json({
                status: false,
                message: data.msg
            });
        }
    } catch (error) {
        console.log('---agpayment create payment errors start---');
        console.log(error);
        console.log('---agpayment create payment errors end---');
        throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Something went wrong');
    }
});

export const agpayinCallback = async (c: Context) => {
    return c.json({ message: 'not implemented' });
};

export const agpayoutCallback = async (c: Context) => {
    return c.json({ message: 'not implemented' });
};
