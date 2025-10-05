import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/bonus.controller';
import router from 'src';

const ErrorSchema = z.object({
    error: z.string()
});

// const bonus = new OpenAPIHono();
//
export const getBonusesRoute = createRoute({
    method: 'get',
    path: '/',
    tags: ['Bonus'],
    summary: 'Get Bonuses',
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

// bonus.openapi(getBonusesRoute, controller.getBonuses as any);

export const getBonusListRoute = createRoute({
    method: 'get',
    path: '/list',
    tags: ['Bonus'],
    summary: 'Get Bonus List',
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

// bonus.openapi(getBonusListRoute, controller.getBonusList as any);

export const getBonusRoute = createRoute({
    method: 'get',
    path: '/:bonusId',
    tags: ['Bonus'],
    summary: 'Get Bonus',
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

export const generateRoutes = function (router: any) {
    router.openapi(getBonusesRoute, controller.getBonuses as any);
    router.openapi(getBonusListRoute, controller.getBonusList as any);
    router.openapi(getBonusRoute, controller.getBonus as any);
    return router.routes;
};
// bonus.openapi(getBonusRoute, controller.getBonus as any);
// export default bonus;
