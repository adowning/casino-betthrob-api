import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/vip-spin-prize.controller';

const ErrorSchema = z.object({
    error: z.string()
});

const vipSpinPrize = new OpenAPIHono();

const getVipSpinPrizeListRoute = createRoute({
    method: 'get',
    path: '/',
    tags: ['VipSpinPrize'],
    summary: 'Get Vip Spin Prize List',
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

const getVipSpinPrizesRoute = createRoute({
    method: 'get',
    path: '/get-prize',
    tags: ['VipSpinPrize'],
    summary: 'Get Vip Spin Prizes',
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

const updateVipSpinPrizeRoute = createRoute({
    method: 'patch',
    path: '/:vipSpinPrizeId',
    tags: ['VipSpinPrize'],
    summary: 'Update Vip Spin Prize',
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

export const generateRoutes = function (vipSpinPrize: any) {
    vipSpinPrize.openapi(getVipSpinPrizesRoute, controller.getVipSpinPrizes as any);
    vipSpinPrize.openapi(getVipSpinPrizeListRoute, controller.getVipSpinPrizeList as any);
    vipSpinPrize.openapi(updateVipSpinPrizeRoute, controller.updateVipSpinPrize as any);
    return vipSpinPrize.routes;
};
// bonus.openapi(getBonusRoute, controller.getBonus as any);
// export default bonus;
