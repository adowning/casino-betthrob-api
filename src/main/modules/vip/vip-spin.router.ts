import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/vip-spin.controller';

const ErrorSchema = z.object({
    error: z.string()
});

const getReadySpinRoute = createRoute({
    method: 'get',
    path: '/ready',
    tags: ['VipSpin'],
    summary: 'Get Ready Spin',
    responses: {
        200: {
            description: 'Success'
        },
        400: {
            description: 'Bad Request',
            content: { 'application/json': { schema: ErrorSchema } }
        },
        500: {
            description: 'Internal Server Error',
            content: { 'application/json': { schema: ErrorSchema } }
        }
    }
});

const playSpinRoute = createRoute({
    method: 'get',
    path: '/play',
    tags: ['VipSpin'],
    summary: 'Play Spin',
    responses: {
        200: {
            description: 'Success'
        },
        400: {
            description: 'Bad Request',
            content: { 'application/json': { schema: ErrorSchema } }
        },
        500: {
            description: 'Internal Server Error',
            content: { 'application/json': { schema: ErrorSchema } }
        }
    }
});

const collectRoute = createRoute({
    method: 'post',
    path: '/collect',
    tags: ['VipSpin'],
    summary: 'Collect',
    responses: {
        200: {
            description: 'Success'
        },
        400: {
            description: 'Bad Request',
            content: { 'application/json': { schema: ErrorSchema } }
        },
        500: {
            description: 'Internal Server Error',
            content: { 'application/json': { schema: ErrorSchema } }
        }
    }
});

const getTotalBonusRoute = createRoute({
    method: 'get',
    path: '/statistic',
    tags: ['VipSpin'],
    summary: 'Get Total Bonus',
    responses: {
        200: {
            description: 'Success'
        },
        400: {
            description: 'Bad Request',
            content: { 'application/json': { schema: ErrorSchema } }
        },
        500: {
            description: 'Internal Server Error',
            content: { 'application/json': { schema: ErrorSchema } }
        }
    }
});

const getWinnersRoute = createRoute({
    method: 'get',
    path: '/winners',
    tags: ['VipSpin'],
    summary: 'Get Winners',
    responses: {
        200: {
            description: 'Success'
        },
        400: {
            description: 'Bad Request',
            content: { 'application/json': { schema: ErrorSchema } }
        },
        500: {
            description: 'Internal Server Error',
            content: { 'application/json': { schema: ErrorSchema } }
        }
    }
});

export const generateRoutes = function (vipSpin: any) {
    vipSpin.openapi(getTotalBonusRoute, controller.getTotalBonus as any);
    vipSpin.openapi(collectRoute, controller.collect as any);
    vipSpin.openapi(playSpinRoute, controller.playSpin as any);
    vipSpin.openapi(getReadySpinRoute, controller.getReadySpin as any);
    vipSpin.openapi(getWinnersRoute, controller.getWinners as any);
    return vipSpin.routes;
};
