
import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';

// auth
import authV2 from '@middlewares/auth.v2';

// zod
import VSchema from '@main/validators/casino.zod';

// controller
import {
    gameSearch,
    getActiveProviders,
    getAllGameList,
    getGameDetail,
    getGames,
    getRecommendGameList,
    getSports,
    launchGame,
    recentBigWin,
    updateGame
} from '@main/controllers/casino.controller.v2';
import { getActiveCategories, getAgGames, getAgGameDetail, agLaunchGame } from '@main/controllers/ag-casino.controller.v2';

const casino = new Hono();

casino.post('/search', gameSearch);
//
casino.post('/launch', authV2, zValidator('json', VSchema.launchGame), launchGame);
casino.post('/provider', zValidator('json', VSchema.getActiveProviders), getActiveProviders);
casino.post('/games', zValidator('json', VSchema.games), getGames);
casino.get('/sports', getSports);
casino.get('/game-detail/:gameCode', zValidator('param', VSchema.gameCode), getGameDetail);
//
casino.post('/ag-launch', authV2, zValidator('json', VSchema.agLaunchGame), agLaunchGame);
casino.get('/ag-category', getActiveCategories);
casino.post('/ag-games', zValidator('json', VSchema.agGames), getAgGames);
casino.get('/ag-game-detail/:gameCode', zValidator('param', VSchema.gameCode), getAgGameDetail);
//
casino.post('/game-list', authV2, zValidator('json', VSchema.gameList), getAllGameList);
casino.get('/recommend', getRecommendGameList);
casino.get('/recent-big-win', recentBigWin);
casino.patch('/game/:gameId', authV2, zValidator('param', VSchema.gameId), zValidator('json', VSchema.updateGame), updateGame);

export default casino;
