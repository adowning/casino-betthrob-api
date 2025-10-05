import { createRoute, OpenAPIHono, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/banner.controller';

const ErrorSchema = z.object({
    error: z.string()
});

export const getBannersRoute = createRoute({
    method: 'get',
    path: '/',
    tags: ['Banners'],
    summary: 'Get Banners',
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

export const getBannerListRoute = createRoute({
    method: 'get',
    path: '/list',
    tags: ['Banners'],
    summary: 'Get Banner List',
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

export const updateBannerRoute = createRoute({
    method: 'patch',
    path: '/:bannerId',
    tags: ['Banners'],
    summary: 'Update Banner',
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
    router.openapi(getBannersRoute, controller.getBanners as any);
    router.openapi(getBannerListRoute, controller.getBannerList as any);
    router.openapi(updateBannerRoute, controller.updateBanner as any);
    return router.routes;
};
