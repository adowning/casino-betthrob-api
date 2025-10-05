import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/vip-level.controller';

const ErrorSchema = z.object({
    error: z.string()
});

const createVipLevelRoute = createRoute({
    method: 'post',
    path: '/',
    tags: ['VipLevel'],
    summary: 'Create Vip Level',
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

const getVipLevelsRoute = createRoute({
    method: 'get',
    path: '/list',
    tags: ['VipLevel'],
    summary: 'Get Vip Levels',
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

const getVipLevelListRoute = createRoute({
    method: 'get',
    path: '/:parentId/get',
    tags: ['VipLevel'],
    summary: 'Get Vip Level List',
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

const updateVipLevelRoute = createRoute({
    method: 'patch',
    path: '/:vipLevelId',
    tags: ['VipLevel'],
    summary: 'Update Vip Level',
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

export const generateRoutes = function (vipLevel: any) {
    vipLevel.openapi(getVipLevelListRoute, controller.getVipLevelList as any);
    vipLevel.openapi(getVipLevelsRoute, controller.getVipLevels as any);
    vipLevel.openapi(createVipLevelRoute, controller.createVipLevel as any);
    vipLevel.openapi(updateVipLevelRoute, controller.updateVipLevel as any);
    return vipLevel.routes;
};
