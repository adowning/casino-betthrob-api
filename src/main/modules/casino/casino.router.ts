
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/casino.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

const casino = new OpenAPIHono();

const gameSearchRoute = createRoute({
  method: 'post',
  path: '/search',
  tags: ['Casino'],
  summary: 'Game Search',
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

casino.openapi(gameSearchRoute, controller.gameSearch as any);

const launchGameRoute = createRoute({
  method: 'post',
  path: '/launch',
  tags: ['Casino'],
  summary: 'Launch Game',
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

casino.openapi(launchGameRoute, controller.launchGame as any);

const getActiveProvidersRoute = createRoute({
  method: 'post',
  path: '/provider',
  tags: ['Casino'],
  summary: 'Get Active Providers',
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

casino.openapi(getActiveProvidersRoute, controller.getActiveProviders as any);

const getGamesRoute = createRoute({
  method: 'post',
  path: '/games',
  tags: ['Casino'],
  summary: 'Get Games',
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

casino.openapi(getGamesRoute, controller.getGames as any);

const getSportsRoute = createRoute({
  method: 'get',
  path: '/sports',
  tags: ['Casino'],
  summary: 'Get Sports',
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

casino.openapi(getSportsRoute, controller.getSports as any);

const getGameDetailRoute = createRoute({
  method: 'get',
  path: '/game-detail/:gameCode',
  tags: ['Casino'],
  summary: 'Get Game Detail',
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

casino.openapi(getGameDetailRoute, controller.getGameDetail as any);

const agLaunchGameRoute = createRoute({
  method: 'post',
  path: '/ag-launch',
  tags: ['Casino'],
  summary: 'Ag Launch Game',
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

casino.openapi(agLaunchGameRoute, controller.agLaunchGame as any);

const getActiveCategoriesRoute = createRoute({
  method: 'get',
  path: '/ag-category',
  tags: ['Casino'],
  summary: 'Get Active Categories',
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

casino.openapi(getActiveCategoriesRoute, controller.getActiveCategories as any);

const getAgGamesRoute = createRoute({
  method: 'post',
  path: '/ag-games',
  tags: ['Casino'],
  summary: 'Get Ag Games',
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

casino.openapi(getAgGamesRoute, controller.getAgGames as any);

const getAgGameDetailRoute = createRoute({
  method: 'get',
  path: '/ag-game-detail/:gameCode',
  tags: ['Casino'],
  summary: 'Get Ag Game Detail',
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

casino.openapi(getAgGameDetailRoute, controller.getAgGameDetail as any);

const getAllGameListRoute = createRoute({
  method: 'post',
  path: '/game-list',
  tags: ['Casino'],
  summary: 'Get All Game List',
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

casino.openapi(getAllGameListRoute, controller.getAllGameList as any);

const getRecommendGameListRoute = createRoute({
  method: 'get',
  path: '/recommend',
  tags: ['Casino'],
  summary: 'Get Recommend Game List',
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

casino.openapi(getRecommendGameListRoute, controller.getRecommendGameList as any);

const recentBigWinRoute = createRoute({
  method: 'get',
  path: '/recent-big-win',
  tags: ['Casino'],
  summary: 'Recent Big Win',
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

casino.openapi(recentBigWinRoute, controller.recentBigWin as any);

const updateGameRoute = createRoute({
  method: 'patch',
  path: '/game/:gameId',
  tags: ['Casino'],
  summary: 'Update Game',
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

casino.openapi(updateGameRoute, controller.updateGame as any);

export default casino;
