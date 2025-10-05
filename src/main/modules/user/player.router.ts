
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/player.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

// const player = new OpenAPIHono();

export const getPlayerBalanceRoute = createRoute({
  method: 'get',
  path: '/balance',
  tags: ['Player'],
  summary: 'Get Player Balance',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

// player.openapi(getPlayerBalanceRoute, controller.getPlayerBalance as any);

export const updateUsernameRoute = createRoute({
  method: 'patch',
  path: '/username',
  tags: ['Player'],
  summary: 'Update Username',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

// player.openapi(updateUsernameRoute, controller.updateUsername as any);

export const updateCurrencyRoute = createRoute({
  method: 'patch',
  path: '/currency',
  tags: ['Player'],
  summary: 'Update Currency',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

// player.openapi(updateCurrencyRoute, controller.updateCurrency as any);

export const updateAvatarRoute = createRoute({
  method: 'patch',
  path: '/avatar',
  tags: ['Player'],
  summary: 'Update Avatar',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

// player.openapi(updateAvatarRoute, controller.updateAvatar as any);

export const updatePasswordRoute = createRoute({
  method: 'patch',
  path: '/password',
  tags: ['Player'],
  summary: 'Update Password',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

// player.openapi(updatePasswordRoute, controller.updatePassword as any);

export const createPlayerTransactionsRoute = createRoute({
  method: 'post',
  path: '/transaction',
  tags: ['Player'],
  summary: 'Get Player Transactions',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

// player.openapi(getPlayerTransactionsRoute, controller.getPlayerTransactions as any);

export const getPlayerGameRoute = createRoute({
  method: 'get',
  path: '/my-games',
  tags: ['Player'],
  summary: 'Get Player Game',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

// player.openapi(getPlayerGameRoute, controller.getPlayerGame as any);

export const createPlayerDepositRoute = createRoute({
  method: 'post',
  path: '/deposit',
  tags: ['Player'],
  summary: 'Get Player Deposit',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

// player.openapi(getPlayerDepositRoute, controller.getPlayerDeposit as any);

export const createPlayerWithdrawRoute = createRoute({
  method: 'post',
  path: '/withdraw',
  tags: ['Player'],
  summary: 'Get Player Withdraw',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

// player.openapi(getPlayerWithdrawRoute, controller.getPlayerWithdraw as any);

export const createPlayerBonusRoute = createRoute({
  method: 'post',
  path: '/bonus',
  tags: ['Player'],
  summary: 'Get Player Bonus',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

// player.openapi(getPlayerBonusRoute, controller.getPlayerBonus as any);

export const claimBonusRoute = createRoute({
  method: 'get',
  path: '/bonus/:bonusId/claim',
  tags: ['Player'],
  summary: 'Claim Bonus',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

// player.openapi(claimBonusRoute, controller.claimBonus as any);

export const getKycRoute = createRoute({
  method: 'get',
  path: '/kyc',
  tags: ['Player'],
  summary: 'Get Kyc',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

// player.openapi(getKycRoute, controller.getKyc as any);

export const generateRoutes = function (router: any) {
    router.openapi(getPlayerBalanceRoute, controller.getPlayerBalance as any);
    router.openapi(updateUsernameRoute, controller.updateUsername as any);
    router.openapi(updateCurrencyRoute, controller.updateCurrency as any);
    router.openapi(updateAvatarRoute, controller.updateAvatar as any);
    router.openapi(updatePasswordRoute, controller.updatePassword as any);
    router.openapi(createPlayerTransactionsRoute, controller.getPlayerTransactions as any);
    router.openapi(getPlayerGameRoute, controller.getPlayerGame as any);
    router.openapi(createPlayerDepositRoute, controller.getPlayerDeposit as any);
    router.openapi(createPlayerWithdrawRoute, controller.getPlayerWithdraw as any);
    router.openapi(createPlayerBonusRoute, controller.getPlayerBonus as any);
    router.openapi(claimBonusRoute, controller.claimBonus as any);
    router.openapi(getKycRoute, controller.getKyc as any);
    return router.routes;
};
// export default player;
