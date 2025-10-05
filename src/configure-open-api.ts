import { Scalar } from '@scalar/hono-api-reference';
import { z } from 'zod';
import type { OpenAPIHono } from '@hono/zod-openapi';
import { AppBindings } from './app.v2';
import { User, users } from './database/';
import type { Schema } from 'hono';
export type AppOpenAPI<S extends Schema = {}> = OpenAPIHono<AppBindings, S>;

// User-related components
export const UserComponents = {
    schemas: {
        User: users
        // UserAmount: z.object({
        //     amount: z.number(),
        //     currency: z.object({
        //         fiat: z.boolean(),
        //         name: z.string(),
        //         symbol: z.string(),
        //         type: z.string()
        //     }),
        //     withdraw: z.number(),
        //     rate: z.number()
        // }),
        // UserCheck: z.object({
        //     userCheck: z.boolean()
        // }),
        // VipInfo: z.object({
        //     vipLevel: z.number().nullable()
        // })
    }
} as const;

// // VIP-related components
// export const VipComponents = {
//   schemas: {
//     VipRank: VipRankSchema,
//     VipLevel: VipLevelSchema,
//     VipCashback: VipCashbackSchema,
//     VipLevelUpBonus: VipLevelUpBonusSchema,
//     VipSpinReward: VipSpinRewardSchema,
//   },

export default function configureOpenAPI(app: AppOpenAPI) {
    app.doc('/doc', {
        openapi: '3.0.0',
        info: {
            version: '1', //packageJSON.version,
            title: 'CashFlow Casino API',
            description: 'API for CashFlow Casino platform including user management, VIP system, and wallet operations'
        }
    });

    app.get(
        '/reference',
        Scalar({
            url: '/doc',
            theme: 'kepler',
            authentication: {
                preferredSecurityScheme: 'httpBearer',
                securitySchemes: {
                    // apiKeyHeader: {
                    //     value: 'tokenValue'
                    // },
                    httpBearer: {
                        token: 'xyz token value'
                    }
                    // httpBasic: {
                    //     username: 'username',
                    //     password: 'password'
                    // },
                    // flows: {
                    //     authorizationCode: {
                    //         token: 'auth code token'
                    //     }
                    // }
                    // layout: "classic",
                    // defaultHttpClient: {
                    //     targetKey: 'js',
                    //     clientKey: 'fetch',
                    // },
                }
            }
        })
    );
}
