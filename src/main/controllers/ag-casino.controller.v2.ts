
import axios from 'axios';
import crypto from 'crypto';
import httpStatus from 'http-status';
import { Context } from 'hono';
// utils
import ApiError from '@utils/ApiError';
import catchAsyncV2 from '@utils/catchAsync.v2';
// config
import config from '@config/index';
import { AG_CURRENCY_OBJ } from '@config/static';
// services
import userService from '@main/services/user.service';
import agLogService from '@main/services/ag-log.service';
import balanceService from '@main/services/balance.service';
import agCasinoService from '@main/services/ag-casino.service';
import currencyService from '@main/services/currency.service';
import transactionService from '@main/services/transaction.service';
import playerBonusService from '@main/services/player-bonus.service';

function hmacSHA256Sign(secretKey: string, data: string) {
    return crypto.createHmac('sha256', secretKey).update(data, 'utf8').digest('hex');
}

export const getCategoryList = async () => {
    try {
        console.info('===get AG casino category start===');
        const timestamp = Date.now().toString();
        const nonce = Math.random().toString();
        const contentProcessingType = 'HmacSHA256';

        const jsonBody = {
            currencyCode: 'BR_BRL',
            lang: 'en'
        };

        const spliceResult = config.agCasino.merchantCode + timestamp + nonce + contentProcessingType;
        const dataToSign = spliceResult + JSON.stringify(jsonBody);

        const sign = hmacSHA256Sign(config.agCasino.secretKey, dataToSign);

        const response = await axios.post(`${config.agCasino.host}/game/v3/game/getCategory`, jsonBody, {
            headers: {
                'Content-Type': 'application/json',
                'X-MERCHANT-CODE': config.agCasino.merchantCode,
                'X-TIMESTAMP': timestamp,
                'X-NONCE': nonce,
                'X-SIGN': sign,
                'X-CONTENT-PROCESSING-TYPE': contentProcessingType
            }
        });

        if (response.data.code === 'C10000') {
            const data = response.data.data;
            await agCasinoService.createCategories(data.categoryDataList);
            console.info('===get AG casino category end===');
        } else {
            console.info('===get AG casino category error===');
            console.log(response.data);
        }
    } catch (error) {
        console.info('===get AG casino category error===');
        console.log(error);
    }
};

export const getGameList = async () => {
    try {
        console.info('===get AG casino game start===');

        const categories = await agCasinoService.getCategories();
        for (let i = 0; i < categories.length; i += 1) {
            const timestamp = Date.now().toString();
            const nonce = Math.random().toString();
            const contentProcessingType = 'HmacSHA256';

            const jsonBody = {
                currencyCode: 'BR_BRL',
                lang: 'en',
                categoryCode: categories[i].categoryCode
            };

            const spliceResult = config.agCasino.merchantCode + timestamp + nonce + contentProcessingType;
            const dataToSign = spliceResult + JSON.stringify(jsonBody);

            const sign = hmacSHA256Sign(config.agCasino.secretKey, dataToSign);

            const response = await axios.post(`${config.agCasino.host}/game/v3/game/getGameList`, jsonBody, {
                headers: {
                    'Content-Type': 'application/json',
                    'X-MERCHANT-CODE': config.agCasino.merchantCode,
                    'X-TIMESTAMP': timestamp,
                    'X-NONCE': nonce,
                    'X-SIGN': sign,
                    'X-CONTENT-PROCESSING-TYPE': contentProcessingType
                }
            });
            if (response.data.code === 'C10000') {
                const data = response.data.data;
                const gameList = data.gameItemList.map((game) => ({
                    ...game,
                    categoryCode: categories[i].categoryCode
                }));
                await agCasinoService.createGames(gameList);
                console.info('===get AG casino game end===');
            } else {
                console.info('===get AG casino game error===');
                console.log(response.data);
            }
        }
    } catch (error) {
        console.info('===get AG casino game error===');
        console.log(error);
    }
};

export const agLaunchGame = catchAsyncV2(async (c: Context) => {
    try {
        const reqData = await c.req.json();
        const user = c.get('user');
        const currency = await currencyService.getCurrencyById(user.currencyId);
        if (!AG_CURRENCY_OBJ[currency.name]) {
            throw new ApiError(httpStatus.BAD_REQUEST, 'Your currency dose not supported');
        }
        const timestamp = Date.now().toString();
        const nonce = Math.random().toString();
        const contentProcessingType = 'HmacSHA256';

        const userAgent = c.req.header('user-agent');
        const isMobile = /mobile/i.test(userAgent);
        const balance = await balanceService.getBalanceByUserId(user._id);

        const data = {
            gameCode: reqData.gameCode,
            playerSession: user._id,
            playerUniqueId: user._id,
            currencyCode: AG_CURRENCY_OBJ[currency.name],
            language: 'en',
            balance: balance.amount,
            subMerchantCode: '',
            terminalType: isMobile ? 'PHONE' : 'PC',
            returnUrl: 'https://betthrob.com/casino/SLOT'
        };

        const spliceResult = config.agCasino.merchantCode + timestamp + nonce + contentProcessingType;
        const dataToSign = spliceResult + JSON.stringify(data);

        const sign = hmacSHA256Sign(config.agCasino.secretKey, dataToSign);

        const response = await axios.post(`${config.agCasino.host}/game/v3/game/launchUrl`, data, {
            headers: {
                'Content-Type': 'application/json',
                'X-MERCHANT-CODE': config.agCasino.merchantCode,
                'X-TIMESTAMP': timestamp,
                'X-NONCE': nonce,
                'X-SIGN': sign,
                'X-CONTENT-PROCESSING-TYPE': contentProcessingType
            }
        });

        if (response.data.code === 'C10000') {
            return c.json({ status: true, url: response.data.data.url });
        }
        if (response.data.code === 'C10010') {
            return c.json({ status: false, message: 'This game does not support your currency' });
        }
        return c.json({ status: false, message: response.data.msg });
    } catch (error) {
        console.log(error.response.data);
        throw new ApiError(httpStatus.NOT_FOUND, error.message);
    }
});

export const getActiveCategories = catchAsyncV2(async (c: Context) => {
    const categories = await agCasinoService.getActiveCategories();
    return c.json(categories);
});

export const getAgGames = catchAsyncV2(async (c: Context) => {
    const { categoryCodes, currentPage, perPage } = await c.req.json();
    const games = await agCasinoService.getGames(currentPage, perPage, categoryCodes);
    return c.json(games);
});

export const getAgGameDetail = catchAsyncV2(async (c: Context) => {
    const game = await agCasinoService.gameDetail(c.req.param('gameCode'));
    if (!game) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Game not found');
    }
    return c.json(game);
});
