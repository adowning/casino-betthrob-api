import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/referral-code.controller';

const ErrorSchema = z.object({
    error: z.string()
});

const getReferralStatusRoute = createRoute({
    method: 'get',
    path: '/status',
    tags: ['ReferralCode'],
    summary: 'Get Referral Status',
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

const getReferralCodesRoute = createRoute({
    method: 'get',
    path: '/',
    tags: ['ReferralCode'],
    summary: 'Get Referral Codes',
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

// referralCode.openapi(getReferralCodesRoute, controller.getReferralCodes as any);

// export default referralCode;
export const generateRoutes = function (referralCode: any) {
    referralCode.openapi(getReferralStatusRoute, controller.getReferralStatus as any);
    referralCode.openapi(getReferralCodesRoute, controller.getReferralCodes as any);
    return referralCode.routes;
};
