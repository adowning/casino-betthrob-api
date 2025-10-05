import page from './page.route.v2';
import { OpenAPIHono } from '@hono/zod-openapi';
import { swaggerUI } from '@hono/swagger-ui';
import { prismaMiddleware } from './generated/middleware/prismaMiddleware';
import { vip as vipRoutes } from './main/modules/vip/vip.routes';
import { finance as financeRoutes } from './main/modules/finance/finance.routes';
import { common as commonRoutes } from './main/modules/common/common.routes';
import { user as userRoutes } from './main/modules/user/user.routes';
import { auth as authRoutes } from './main/modules/auth/auth.routes';
import configureOpenAPI from './configure-open-api';
// Add it to your Hono app

export interface AppBindings {
    //   Variables: {
    //     logger: PinoLogger;
    //     user: UserWithRelations;
    //     authSession: AuthSessions;
    //     gameSession: GameSessionsWithRelations;
    //     wallet: Wallets;
    //     vipInfo: VipInfo;
    //     operator: OperatorsWithRelations;
    //     affiliate: Affiliate;
    //   };
}

export function createRouter() {
    return new OpenAPIHono<AppBindings>({
        strict: false

        // defaultHook,
    });
}

function createApp() {
    const app = createRouter();
    return app;
}

const app = createApp();

app.use('*', prismaMiddleware);
app.route('/', page);
console.log(vipRoutes);
const modules = [authRoutes, vipRoutes, financeRoutes, commonRoutes, userRoutes] as const;

modules.forEach((route) => {
    // console.log(route);

    app.route('', route);
});
// Generate OpenAPI documentation
const openApiDoc = app.getOpenAPIDocument({
    openapi: '3.0.0',
    info: {
        version: '1.0.0',
        title: 'Prisma-Canela API',
        description: 'Auto-generated API using Prisma-Canela code generator'
    }
});
configureOpenAPI(app);

// Swagger UI documentation
// app.get('/docs', swaggerUI({ url: '/docs/openapi.json' }));
// app.get('/docs/openapi.json', (c) => {
//     return c.json(openApiDoc);
// });

export default app;
