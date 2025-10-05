import { pgTable, uuid, varchar, text, boolean, integer, timestamp, index } from 'drizzle-orm/pg-core';

// Game table definition
export const games = pgTable(
    'games',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Game identification
        gameCode: varchar('game_code', { length: 255 }).notNull(),
        gameName: varchar('game_name', { length: 255 }).notNull(),
        gameType: varchar('game_type', { length: 255 }).notNull(),

        // Media and assets
        imageUrl: varchar('image_url', { length: 500 }).default(''),
        ownImg: varchar('own_img', { length: 255 }).default(''),

        // Provider information
        productId: integer('product_id'),
        productCode: integer('product_code'),

        // Supported currencies
        supportCurrency: text('support_currency').array().default([]),

        // Status and configuration
        status: varchar('status', { length: 50 }).default('active'),
        state: boolean('state').default(true).notNull(),
        recommend: boolean('recommend').default(false).notNull(),
        order: integer('order').default(0).notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound indexes matching requirements
        gameSearchIndex: index('games_search_index').on(
            table.gameCode,
            table.gameType,
            table.productId,
            table.productCode,
            table.status
        ),

        // Additional useful indexes
        gameCodeIndex: index('games_game_code_index').on(table.gameCode),
        gameNameIndex: index('games_game_name_index').on(table.gameName),
        gameTypeIndex: index('games_game_type_index').on(table.gameType),
        statusIndex: index('games_status_index').on(table.status),
        stateIndex: index('games_state_index').on(table.state),
        recommendIndex: index('games_recommend_index').on(table.recommend),
        productIdIndex: index('games_product_id_index').on(table.productId),
        productCodeIndex: index('games_product_code_index').on(table.productCode),
        orderIndex: index('games_order_index').on(table.order)
    })
);

// Type definitions
export type Game = typeof games.$inferSelect;
export type NewGame = typeof games.$inferInsert;
