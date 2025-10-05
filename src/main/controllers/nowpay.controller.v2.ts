
import axios from 'axios';
import { groupBy } from 'lodash';
import httpStatus from 'http-status';
import { Context } from 'hono';
// utils
import ApiError from '@utils/ApiError';
import catchAsyncV2 from '@utils/catchAsync.v2';
// config
import config from '@config/index';
// services
import userService from '@main/services/user.service';
import nowpayService from '@main/services/nowpay.service';
import balanceService from '@main/services/balance.service';
import settingService from '@main/services/setting.service';
import currencyService from '@main/services/currency.service';
import transactionService from '@main/services/transaction.service';
import nowpayWithdrawService from '@main/services/nowpay-withdraw.service';
import withdrawService from '@main/services/withdraw.service';
import bonusService from '@main/services/bonus.service';
import playerBonusService from '@main/services/player-bonus.service';
import depositService from '@main/services/deposit.service';

const getDepositStatus = (status: string) => {
    switch (status) {
        case 'waiting':
            return 'pending';
        case 'confirming':
        case 'confirmed':
        case 'sending':
            return 'process';
        case 'partially_paid':
        case 'finished':
            return 'success';
        case 'failed':
        case 'expired':
            return 'failed';
    }
};

export const initAuth = async () => {
    try {
        const response = await axios.post(`${config.nowpay.host}/v1/auth`, {
            email: config.nowpay.email,
            password: config.nowpay.password
        });
        const data = response.data;
        await (global as any).redis.set('nowpay-token', data.token);
    } catch (error) {
        console.log('---Nowpayment get token error start---');
        console.error(error.message);
        console.log('---Nowpayment get token error end---');
    }
};

export const initCurrency = async () => {
    try {
        const response = await axios.get(`${config.nowpay.host}/v1/full-currencies`, {
            headers: {
                'x-api-key': config.nowpay.apiKey
            }
        });
        const data = response.data;
        await nowpayService.createCurrencies(data.currencies);
    } catch (error) {
        console.log('---Nowpayment get currency error start---');
        console.error(error.message);
        console.log('---Nowpayment get currency error end---');
    }
};

export const loadCurrency = catchAsyncV2(async (c: Context) => {
    try {
        const response = await axios.get(`${config.nowpay.host}/v1/full-currencies`, {
            headers: {
                'x-api-key': config.nowpay.apiKey
            }
        });
        const data = response.data;
        await nowpayService.createCurrencies(data.currencies);
        return c.json(data.currencies);
    } catch (error) {
        console.log('---Nowpayment get currency error start---');
        console.error(error.message);
        console.log('---Nowpayment get currency error end---');
        throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Something went wrong');
    }
});

export const loadaVailableCurrency = async () => {
    const response = await axios.get(`${config.nowpay.host}/v1/balance`, {
        headers: {
            'x-api-key': config.nowpay.apiKey
        }
    });
    const data = response.data;
    await (global as any).redis.set('nowpay-balance', JSON.stringify(data));
    const keys = Object.keys(data).map((k) => k.toUpperCase());
    const currencies = await nowpayService.getCurrenciesByCodes(keys);
    const balance = currencies.map((currency) => {
        const amount = data[currency.code.toLowerCase()].amount;
        return {
            ...currency,
            availableAmount: amount * currency.usd
        };
    });
    console.log(currencies, '--- now currencies balance ---', balance);
    return balance;
};

export const getCurrency = catchAsyncV2(async (c: Context) => {
    try {
        const currencies = await nowpayService.getCurrencies();
        return c.json(groupBy(currencies, 'network'));
    } catch (error) {
        throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Something went wrong');
    }
});

export const getNowpayCurrency = catchAsyncV2(async (c: Context) => {
    const currencies = await nowpayService.getNowpayCurrency(await c.req.json());
    return c.json(currencies);
});

export const updateＣurrency = catchAsyncV2(async (c: Context) => {
    const item = await nowpayService.getCurrencyById(c.req.param('currencyId'));
    if (!item) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Currency not found');
    }
    const currency = await nowpayService.updateＣurrency(c.req.param('currencyId'), await c.req.json());
    return c.json(currency);
});

export const updateNowpayCurrency = catchAsyncV2(async (c: Context) => {
    const id = c.req.param('id');
    const currency = await nowpayService.updateNowpayCurrency({ _id: id }, await c.req.json());
    return c.json(currency);
});

export const createPayment = catchAsyncV2(async (c: Context) => {
    try {
        const user = c.get('user');
        const userId = user._id;
        const currencyId = user.currencyId;
        const { amount, currency } = await c.req.json();

        const checkResponse = await axios.get(
            `${config.nowpay.host}/v1/min-amount?currency_from=${currency}&is_fixed_rate=False`,
            {
                headers: {
                    'x-api-key': config.nowpay.apiKey
                }
            }
        );

        const checkData = checkResponse.data;
        console.log('---nowpay min amount check start---');
        console.log(checkData, amount);
        console.log('---nowpay min amount check end---');

        if (amount < checkData.min_amount) {
            return c.json({ status: false, message: `Min amount is ${checkData.min_amount}` });
        }

        const userCurrency = await currencyService.getCurrencyById(currencyId);
        const nowpayCurrency = await nowpayService.getCurrencyByCode(currency);
        let cryptoToUsdRate = 0;
        if (nowpayCurrency.usd > 0 && !nowpayCurrency.rate_code) {
            cryptoToUsdRate = nowpayCurrency.usd;
        } else {
            const rateResponse = await axios.get(
                `https://api.coingecko.com/api/v3/simple/price?ids=${nowpayCurrency.rate_code}&vs_currencies=usd`
            );
            const responseObject = rateResponse.data;
            console.log('---nowpay crypto to USD start---');
            console.log(responseObject);
            console.log('---nowpay crypto to USD end---');
            cryptoToUsdRate = responseObject[nowpayCurrency.rate_code].usd;
        }
        await nowpayService.updateNowpayCurrency({ rate_code: nowpayCurrency.rate_code }, { usd: cryptoToUsdRate });

        const setting = await settingService.getSetting();
        const usdToFiatRate = setting.rates[userCurrency.name];
        const usdAmount = Number(amount) * Number(cryptoToUsdRate);

        const fiatAmount = usdAmount * usdToFiatRate;
        console.log('---nowpay to Fiat amount start---');
        console.log(fiatAmount);
        console.log('---nowpay to Fiat amount end---');

        const response = await axios.post(
            `${config.nowpay.host}/v1/payment`,
            {
                price_amount: usdAmount,
                price_currency: 'usd',
                pay_amount: amount,
                pay_currency: currency,
                ipn_callback_url: 'https://betthrob.com/api/nowpay/deposit-callback',
                order_id: new Date().valueOf(),
                order_description: 'deposit'
            },
            {
                headers: {
                    'x-api-key': config.nowpay.apiKey
                }
            }
        );
        const data = response.data;
        console.log('---nowpay create payment response start---');
        console.log(data);
        console.log('---nowpay create payment response end---');

        const depositData = {
            userId,
            currencyId,
            currency: userCurrency.name,
            amount: fiatAmount,
            status: 'pending',
            payinType: 'nowpayment',
            description: '',
            gatewayOrderId: data.order_id,
            data: {
                pay_address: data.pay_address,
                pay_amount: data.pay_amount,
                pay_currency: data.pay_currency,
                network: data.network,
                logo_url: nowpayCurrency.logo_url
            }
        };
        const deposit = await depositService.createDeposit(depositData);

        await nowpayService.createNowpayLog({ ...data, userId, depositId: deposit._id });
        const pendingDeposit = await depositService.getPendingDeposit(userId);
        return c.json({ status: true, pendingDeposit });
    } catch (error) {
        console.log('---nowpay create payment errors start---');
        console.log(error);
        console.log('---nowpay create payment errors end---');
        if (error.response && error.response.data) {
            throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, error.response.data.message);
        }
        throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Something went wrong');
    }
});

export const depositCallback = async (c: Context) => {
    return c.json({ message: 'not implemented' });
};

export const withdrawCallback = async (c: Context) => {
    return c.json({ message: 'not implemented' });
};

export const getWithdrawableCurrency = catchAsyncV2(async (c: Context) => {
    try {
        const { withdrawAmount, currencyCode } = await c.req.json();
        const setting = await settingService.getSetting();
        const rates = setting.rates;
        if (rates[currencyCode.toUpperCase()]) {
            const validCurrencies = await loadaVailableCurrency();
            const rate = rates[currencyCode.toUpperCase()];
            const usd = withdrawAmount * (1 / rate);
            const nowpayCurrencies = validCurrencies.filter((vc) => vc.availableAmount >= usd);
            return c.json(groupBy(nowpayCurrencies, 'network'));
        }
        console.log(currencyCode);
        console.log('---currency is invalid---');
        throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Something went wrong');
    } catch (error) {
        console.log(error);
        throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Something went wrong');
    }
});
