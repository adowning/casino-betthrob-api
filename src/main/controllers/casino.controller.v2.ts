
import axios from 'axios';
import crypto from 'crypto';
import { groupBy } from 'lodash';
import httpStatus from 'http-status';
import { isValidObjectId } from 'mongoose';
import { Context } from 'hono';
import * as UAParser from 'ua-parser-js';
// utils
import ApiError from '@utils/ApiError';
import catchAsyncV2 from '@utils/catchAsync.v2';
import { getIpAddress, getMainCurrency } from '@utils/utils.v2';
// config
import config from '@config/index';
import { GS_CURRENCY_RATIO, GS_PRODUCT_CODE, GS_TRANSACTION_ACTION } from '@config/static';
// service
import casinoService from '@main/services/casino.service';
import currencyService from '@main/services/currency.service';
import balanceService from '@main/services/balance.service';
import casinoLogService from '@main/services/casino-log.service';
import transactionService from '@main/services/transaction.service';
import agCasinoService from '@main/services/ag-casino.service';
import playerBonusService from '@main/services/player-bonus.service';
import sportService from '@main/services/sport.service';
import userService from '@main/services/user.service';

const getLanguge = (lang: string) => {
    switch (lang) {
        case 'cn':
            return 2;
        case 'fr':
            return 10;
        case 'vi':
            return 7;
        case 'pt':
            return 12;
        default:
            return 0;
    }
};

export const generatMD5 = (requestTime: number, requestKey: string) => {
    const keyString = `${requestTime}${config.casino.secretKey}${requestKey}${config.casino.operatorCode}`;
    return crypto.createHash('md5').update(keyString).digest('hex');
};

export const checkMD5 = (operator_code: string, request_time: number, request_key: string) => {
    const keyString = `${operator_code}${request_time}${request_key}${config.casino.secretKey}`;
    return crypto.createHash('md5').update(keyString).digest('hex');
};

export const getProviderList = async (offset: number, size: number) => {
    try {
        console.info('===get casino provider start=== ', offset);
        const requestTime = new Date().valueOf();
        const sign = generatMD5(requestTime, 'productlist');
        const paramData = {
            operator_code: config.casino.operatorCode,
            sign,
            request_time: requestTime,
            offset,
            size
        };
        console.log(paramData);
        const response = await axios.get(`${config.casino.host}/api/operators/available-products`, {
            params: paramData
        });
        console.log('--get provider--');
        console.log(`${config.casino.host}/api/operators/available-products`);
        console.log(response.data);
        console.log('--get provider--');
        if (response.data.code) {
            console.info('===get casino games error===');
            console.error(response.data);
        } else {
            const data = [];
            const groupData = groupBy(response.data, 'product_title');
            Object.keys(groupData).forEach((key) => {
                const currency = groupData[key].map((g) => g.currency);
                data.push({ ...groupData[key][0], currency });
            });
            await casinoService.createProviders(data);
            await sportService.createSports(data.filter((f) => f.game_type === 'SPORT_BOOK'));
            if (response.data.length < size) {
                console.info('===get casino provider end===', response.data.length);
            } else {
                await getProviderList(offset + size, size);
            }
        }
    } catch (error) {
        console.info('===get casino games error===');
        console.error(error.message);
    }
};

export const getGameList = async () => {
    try {
        console.info('===get casino games start===');
        for (let i = 0; i < GS_PRODUCT_CODE.length; i++) {
            const requestTime = new Date().valueOf();
            const sign = generatMD5(requestTime, 'gamelist');
            const data = {
                product_code: GS_PRODUCT_CODE[i],
                operator_code: config.casino.operatorCode,
                sign,
                request_time: requestTime
            };
            const response = await axios.get(`${config.casino.host}/api/operators/provider-games`, {
                params: data
            });

            if (response.data.code === 0 && response.data.provider_games) {
                const gameList = [];
                const groupByGameCode = groupBy(response.data.provider_games, 'game_code');
                Object.keys(groupByGameCode).map((key) => {
                    const currencies = [];
                    groupByGameCode[key].forEach((game) => {
                        currencies.push(game.support_currency);
                    });

                    gameList.push({
                        ...groupByGameCode[key][0],
                        support_currency: currencies.join()
                    });
                });
                await casinoService.createGames(gameList);
            }
        }
        console.info('===get casino games end===');
    } catch (error) {
        console.info('===get casino games error===');
        console.error(error.message);
    }
};

export const launchGame = catchAsyncV2(async (c: Context) => {
    try {
        const reqData = await c.req.json();
        const requestTime = new Date().valueOf();
        const ip = getIpAddress(c);
        const userAgent = c.req.header('user-agent');
        const parser = new UAParser.UAParser(userAgent);
        const result = parser.getResult();
        const sign = generatMD5(requestTime, 'launchgame');
        const user = c.get('user');

        const language = getLanguge(reqData.language || '');
        const supportCurrency = reqData.currency.split(',');

        if (!supportCurrency.includes(user.currency)) {
            if (user.currency === 'IDR') {
                const idrCurrency = supportCurrency.find((item) => item === 'IDR2');
                if (!idrCurrency) {
                    return c.json({ status: false, message: 'This game does not support your currency' });
                }
            }
        }
        const data = {
            operator_code: config.casino.operatorCode,
            member_account: user._id,
            password: user.password,
            nickname: user.username,
            currency: user.currency,
            game_code: reqData.gameCode,
            product_code: reqData.productCode,
            game_type: reqData.gameType,
            language_code: language,
            ip: ip.split(', ')[0],
            platform: result.device.type ? String(result.device.type).toUpperCase() : 'WEB',
            sign,
            request_time: requestTime,
            operator_lobby_url: 'https://betthrob.com'
        };
        console.log(data, '--send data---');
        const response = await axios.post(`${config.casino.host}/api/operators/launch-game`, data);
        console.log(response.data);

        if (response.data.code === 200) {
            return c.json({ status: true, url: response.data.url });
        }
        return c.json({ status: false, message: response.data.message });
    } catch (error) {
        console.log(error.response);
        throw new ApiError(httpStatus.NOT_FOUND, error.message);
    }
});

export const getActiveProviders = catchAsyncV2(async (c: Context) => {
    const providers = await casinoService.getActiveProviders((await c.req.json()).gameType);
    return c.json(providers);
});

export const getGames = catchAsyncV2(async (c: Context) => {
    const { productIds, gameType, currentPage, perPage } = await c.req.json();
    const games = await casinoService.getGames(productIds, gameType, currentPage, perPage);
    return c.json(games);
});

export const getAllGameList = catchAsyncV2(async (c: Context) => {
    const { productCode, currentPage, perPage } = await c.req.json();
    if (productCode === 'ag-slot') {
        const games = await agCasinoService.getAllGameList(currentPage, perPage);
        return c.json(games);
    }
    const games = await casinoService.getAllGameList(productCode, currentPage, perPage);
    return c.json(games);
});

export const getRecommendGameList = catchAsyncV2(async (c: Context) => {
    const agRecommend = await agCasinoService.getRecommendGames();
    const gsRecommend = await casinoService.getRecommendGames();
    return c.json([...agRecommend, ...gsRecommend]);
});

export const updateGame = catchAsyncV2(async (c: Context) => {
    const { gameId } = c.req.param();
    const { provider } = await c.req.json();

    const data = await c.req.json();
    // if (c.req.file) {
    //     data.ownImg = c.req.file.filename;
    // }

    if (provider === 'ag-slot') {
        const games = await agCasinoService.updateGame(gameId, data);
        return c.json(games);
    }

    const games = await casinoService.updateGame(gameId, data);
    return c.json(games);
});

export const getSports = catchAsyncV2(async (c: Context) => {
    const sports = await casinoService.getSports();
    return c.json(sports);
});

export const getGameDetail = catchAsyncV2(async (c: Context) => {
    const game = await casinoService.gameDetail(c.req.param('gameCode'));
    if (!game) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Game not found');
    }
    return c.json(game);
});

export const gameSearch = catchAsyncV2(async (c: Context) => {
    const { name, gameType, currentPage, perPage } = await c.req.json();
    if (gameType === 'SLOT') {
        const game = await agCasinoService.searchGames(name, currentPage, perPage);
        return c.json(game);
    } else if (gameType === '') {
        const agGame = await agCasinoService.searchGames(name, currentPage, perPage);
        if (agGame.count < perPage) {
            const game = await casinoService.searchGames(name, gameType, currentPage, perPage - agGame.count);
            return c.json({ data: [...agGame.data, ...game.data], count: agGame.count + game.count });
        }
        return c.json(agGame);
    } else {
        const game = await casinoService.searchGames(name, gameType, currentPage, perPage);
        return c.json(game);
    }
});

export const recentBigWin = catchAsyncV2(async (c: Context) => {
    const game = await casinoService.recentBigWin();
    return c.json(game);
});
