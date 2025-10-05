import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/vip-bonus.controller';

const ErrorSchema = z.object({
    error: z.string()
});

const claimLevelUpBonusRoute = createRoute({
    method: 'get',
    path: '/claim-level-up-bonus',
    tags: ['VipBonus'],
    summary: 'Claim Level Up Bonus',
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

export const generateRoutes = function (vipBonus: any) {
    vipBonus.openapi(claimLevelUpBonusRoute, controller.claimLevelUpBonus as any);

    return vipBonus.routes;
};
