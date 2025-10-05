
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
import balanceService from '@main/services/balance.service';
import gsPayLogService from '@main/services/gs-pay-log.service';
import currencyService from '@main/services/currency.service';
import userService from '@main/services/user.service';
import transactionService from '@main/services/transaction.service';
import bonusService from '@main/services/bonus.service';
import playerBonusService from '@main/services/player-bonus.service';
import depositService from '@main/services/deposit.service';

function hashMD5(hashString: string) {
    return crypto.createHash('md5').update(hashString).digest('hex');
}

const getDepositStatus = (status: number) => {
    switch (status) {
        case 0:
            return 'failed';
        case 1:
            return 'success';
    }
};

export const gsDeposit = catchAsyncV2(async (c: Context) => {
    try {
        const user = c.get('user');
        const userId = user._id;
        const currency = user.currency;
        const currencyId = user.currencyId;

        const { amount } = await c.req.json();

        const timestamp = new Date().valueOf();
        const params = {
            merchant_ref: String(timestamp),
            product: 'TRC20Buy',
            amount,
            extra: {
                fiat_currency: currency
            },
            notify_url: 'https://betthrob.com/api/gs-pay/deposit-callback',
            return_url: 'https://betthrob.com/wallet/deposit'
        };

        const hashString = `${config.gsPay.merchantNo}${JSON.stringify(params)}MD5${timestamp}${config.gsPay.apiKey}`;
        const signature = hashMD5(hashString);

        const bodyData = {
            merchant_no: config.gsPay.merchantNo,
            timestamp: timestamp,
            sign_type: 'MD5',
            params: JSON.stringify(params),
            sign: signature
        };

        console.log('---gspay create payment request start---');
        console.log(bodyData);
        console.log('---gspay create payment request end---');

        const response = await axios.post(`${config.gsPay.host}/api/gateway/pay`, bodyData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });

        const data = response.data;
        console.log('---gspay create payment response start---');
        console.log(data);
        console.log('---gspay create payment response end---');

        if (data.code === 200) {
            const params = JSON.parse(data.params);

            const depositData = {
                userId,
                currencyId,
                currency,
                amount: amount,
                status: 'pending',
                payinType: 'gspayment',
                description: '',
                gatewayOrderId: params.merchant_ref,
                data: {
                    payurl: params.payurl,
                    product: params.product,
                    fee: params.fee
                }
            };
            const deposit = await depositService.createDeposit(depositData);

            await gsPayLogService.createGsPayDeposit({ ...params, userId, depositId: deposit._id });
            const pendingDeposit = await depositService.getPendingDeposit(userId);
            return c.json({ status: true, pendingDeposit });
        }
        return c.json({ status: false, message: data.message });
    } catch (error) {
        console.log('---gspayment create payment errors start---');
        console.log(error);
        console.log('---gspayment create payment errors end---');
        throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Something went wrong');
    }
});

export const gsDepositCallback = async (c: Context) => {
    return c.json({ message: 'not implemented' });
};

export const gsWithdrawCallback = async (c: Context) => {
    return c.json({ message: 'not implemented' });
};
