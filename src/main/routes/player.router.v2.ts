
import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';

// auth
import authV2 from '@middlewares/auth.v2';

// zod
import VSchema from '@main/validators/player.zod';

// controller
import {
    updateAvatar,
    updateCurrency,
    updateUsername,
    updatePassword,
    getKyc,
    createKyc,
    getPlayerBalance,
    getPlayerWithdraw,
    getPlayerBonus,
    claimBonus,
    getPlayerDeposit,
    getPlayerTransactions,
    getPlayerGame
} from '@main/controllers/player.controller.v2';

const player = new Hono();

player.use('*', authV2);

player.get('/balance', getPlayerBalance);
player.patch('/username', zValidator('json', VSchema.username), updateUsername);
player.patch('/currency', zValidator('json', VSchema.currencyId), updateCurrency);
player.patch('/avatar', updateAvatar);
player.patch('/password', zValidator('json', VSchema.updatePassword), updatePassword);

player.post('/transaction', zValidator('json', VSchema.getTransaction), getPlayerTransactions);

player.get('/my-games', getPlayerGame);

player.post('/deposit', zValidator('json', VSchema.getPayments), getPlayerDeposit);
player.post('/withdraw', zValidator('json', VSchema.getPayments), getPlayerWithdraw);
player.post('/bonus', zValidator('json', VSchema.getBonus), getPlayerBonus);
player.get('/bonus/:bonusId/claim', zValidator('param', VSchema.bonusId), claimBonus);

player.get('/kyc', getKyc);
player.post('/kyc', zValidator('json', VSchema.createKyc), createKyc);
player.patch('/kyc', zValidator('json', VSchema.updatePassword), updatePassword);

export default player;
