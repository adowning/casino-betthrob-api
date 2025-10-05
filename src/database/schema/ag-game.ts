import { pgTable, uuid, varchar, boolean, integer, timestamp, index } from 'drizzle-orm/pg-core';

// AG Game table definition
export const agGames = pgTable(
    'ag-games',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Game information
        gameName: varchar('game_name', { length: 255 }).notNull(),
        gameCode: varchar('game_code', { length: 255 }).notNull(),
        gameType: varchar('game_type', { length: 255 }).default(''),
        categoryCode: varchar('category_code', { length: 255 }).notNull(),

        // Status and configuration
        status: integer('status').notNull(),
        state: boolean('state').default(true).notNull(),
        order: integer('order').default(0).notNull(),
        recommend: boolean('recommend').default(false).notNull(),
        ownImg: varchar('own_img', { length: 255 }).default(''),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound indexes matching mongoose indexes
        gameSearchIndex: index('ag_games_search_index').on(
            table.gameName,
            table.gameCode,
            table.gameType,
            table.status
        ),

        // Additional useful indexes
        gameNameIndex: index('ag_games_game_name_index').on(table.gameName),
        gameCodeIndex: index('ag_games_game_code_index').on(table.gameCode),
        gameTypeIndex: index('ag_games_game_type_index').on(table.gameType),
        statusIndex: index('ag_games_status_index').on(table.status),
        categoryCodeIndex: index('ag_games_category_code_index').on(table.categoryCode),
        stateIndex: index('ag_games_state_index').on(table.state),
        recommendIndex: index('ag_games_recommend_index').on(table.recommend)
    })
);

// Type definitions
export type AgGame = typeof agGames.$inferSelect;
export type NewAgGame = typeof agGames.$inferInsert;
