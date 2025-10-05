import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/preference.controller';

const ErrorSchema = z.object({
    error: z.string()
});

// const preference = new OpenAPIHono();

export const getPreferenceRoute = createRoute({
    method: 'get',
    path: '/',
    tags: ['Preference'],
    summary: 'Get Preference',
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

// preference.openapi(getPreferenceRoute, controller.getPreference as any);

export const generateRoutes = function (router: any) {
    router.openapi(getPreferenceRoute, controller.getPreference as any);
    return router.routes;
};
