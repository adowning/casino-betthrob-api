import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/reward.controller';

const ErrorSchema = z.object({
    error: z.string()
});

const getRewardStatusRoute = createRoute({
    method: 'get',
    path: '/status',
    tags: ['Reward'],
    summary: 'Get Reward Status',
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

const getRewardLogRoute = createRoute({
    method: 'post',
    path: '/get-log',
    tags: ['Reward'],
    summary: 'Get Reward Log',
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

const getRewardActivityRoute = createRoute({
    method: 'get',
    path: '/activity',
    tags: ['Reward'],
    summary: 'Get Reward Activity',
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

const getRewardDashboardRoute = createRoute({
    method: 'get',
    path: '/dashboard',
    tags: ['Reward'],
    summary: 'Get Reward Dashboard',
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

const getRewardConvertRoute = createRoute({
    method: 'post',
    path: '/convert',
    tags: ['Reward'],
    summary: 'Get Reward Convert',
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

const intervalCheckRoute = createRoute({
    method: 'post',
    path: '/interval-check',
    tags: ['Reward'],
    summary: 'Interval Check',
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

export const generateRoutes = function (reward: any) {
    reward.openapi(getRewardStatusRoute, controller.getRewardStatus as any);
    reward.openapi(getRewardDashboardRoute, controller.getRewardDashboard as any);

    reward.openapi(getRewardLogRoute, controller.getRewardLog as any);
    reward.openapi(getRewardActivityRoute, controller.getRewardActivity as any);
    reward.openapi(getRewardConvertRoute, controller.getRewardConvert as any);
    reward.openapi(intervalCheckRoute, controller.intervalCheck as any);

    return reward.routes;
};
