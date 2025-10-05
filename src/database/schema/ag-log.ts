import { pgTable, uuid, varchar, boolean, timestamp, numeric, index } from 'drizzle-orm/pg-core';
import { users } from './user';

// AG Log table definition
export const agLogs = pgTable(
    'ag-logs',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // User reference
        playerUniqueId: uuid('player_unique_id')
            .references(() => users.id)
            .notNull(),

        // Game information
        gameCode: varchar('game_code', { length: 255 }).notNull(),
        roundId: varchar('round_id', { length: 255 }).default(''),
        currencyCode: varchar('currency_code', { length: 10 }).default(''),

        // Transaction details
        type: varchar('type', { length: 50 }).default('BET'),
        status: varchar('status', { length: 50 }).default('accept'),
        orderNo: varchar('order_no', { length: 255 }).default(''),
        betAmount: numeric('bet_amount', { precision: 15, scale: 2 }).notNull(),
        winAmount: numeric('win_amount', { precision: 15, scale: 2 }).default('0'),
        isEnd: boolean('is_end').default(false).notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound indexes matching mongoose indexes
        agLogSearchIndex: index('ag_logs_search_index').on(
            table.playerUniqueId,
            table.gameCode,
            table.roundId,
            table.currencyCode,
            table.orderNo
        ),

        // Additional useful indexes
        playerUniqueIdIndex: index('ag_logs_player_unique_id_index').on(table.playerUniqueId),
        gameCodeIndex: index('ag_logs_game_code_index').on(table.gameCode),
        roundIdIndex: index('ag_logs_round_id_index').on(table.roundId),
        currencyCodeIndex: index('ag_logs_currency_code_index').on(table.currencyCode),
        orderNoIndex: index('ag_logs_order_no_index').on(table.orderNo),
        typeIndex: index('ag_logs_type_index').on(table.type),
        statusIndex: index('ag_logs_status_index').on(table.status),
        isEndIndex: index('ag_logs_is_end_index').on(table.isEnd),
        betAmountIndex: index('ag_logs_bet_amount_index').on(table.betAmount),
        winAmountIndex: index('ag_logs_win_amount_index').on(table.winAmount)
    })
);

// Type definitions
export type AgLog = typeof agLogs.$inferSelect;
export type NewAgLog = typeof agLogs.$inferInsert;
