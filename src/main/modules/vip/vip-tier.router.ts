import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/vip-tiers.controller';

const ErrorSchema = z.object({
    error: z.string()
});

const getVipTiersListRoute = createRoute({
    method: 'get',
    path: '/',
    tags: ['VipTiers'],
    summary: 'Get Vip Tiers List',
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

const updateVipTiersRoute = createRoute({
    method: 'patch',
    path: '/:vipTiersId',
    tags: ['VipTiers'],
    summary: 'Update Vip Tiers',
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

export const generateRoutes = function (vipTiers: any) {
    vipTiers.openapi(getVipTiersListRoute, controller.getVipTiersList as any);
    vipTiers.openapi(updateVipTiersRoute, controller.updateVipTiers as any);
    return vipTiers.routes;
};
// bonus.openapi(getBonusRoute,
