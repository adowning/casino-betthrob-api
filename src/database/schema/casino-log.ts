import { pgTable, uuid, varchar, integer, timestamp, numeric, jsonb, index } from 'drizzle-orm/pg-core';
import { users } from './user';

// Casino Log table definition
export const casinoLogs = pgTable(
    'casino-logs',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // User and provider references
        memberAccount: uuid('member_account')
            .references(() => users.id)
            .notNull(),
        productCode: integer('product_code').notNull(),

        // Game information
        gameType: varchar('game_type', { length: 255 }).notNull(),
        gameCode: varchar('game_code', { length: 255 }).default(''),
        roundId: varchar('round_id', { length: 255 }).default(''),
        channelCode: varchar('channel_code', { length: 255 }).default(''),

        // Transaction details
        action: varchar('action', { length: 255 }).default(''),
        wagerCode: varchar('wager_code', { length: 255 }).default(''),
        wagerStatus: varchar('wager_status', { length: 255 }).default(''),
        wagerType: varchar('wager_type', { length: 255 }).default(''),
        currency: varchar('currency', { length: 10 }).default(''),

        // Amounts
        amount: numeric('amount', { precision: 15, scale: 2 }).default('0'),
        betAmount: numeric('bet_amount', { precision: 15, scale: 2 }).default('0'),
        validBetAmount: numeric('valid_bet_amount', { precision: 15, scale: 2 }).default('0'),
        prizeAmount: numeric('prize_amount', { precision: 15, scale: 2 }).default('0'),
        tipAmount: numeric('tip_amount', { precision: 15, scale: 2 }).default('0'),

        // Timestamps
        settledAt: integer('settled_at').default(0),
        createdAt: integer('created_at').default(0),
        updatedAt: timestamp('updated_at').defaultNow().notNull(),

        // Additional data
        payload: jsonb('payload').$type<Record<string, unknown>>().default({})
    },
    (table) => ({
        // Compound indexes matching mongoose indexes
        casinoLogSearchIndex: index('casino_logs_search_index').on(
            table.memberAccount,
            table.productCode,
            table.gameType,
            table.gameCode,
            table.roundId,
            table.wagerCode
        ),

        // Additional useful indexes
        memberAccountIndex: index('casino_logs_member_account_index').on(table.memberAccount),
        productCodeIndex: index('casino_logs_product_code_index').on(table.productCode),
        gameTypeIndex: index('casino_logs_game_type_index').on(table.gameType),
        gameCodeIndex: index('casino_logs_game_code_index').on(table.gameCode),
        roundIdIndex: index('casino_logs_round_id_index').on(table.roundId),
        wagerCodeIndex: index('casino_logs_wager_code_index').on(table.wagerCode),
        wagerStatusIndex: index('casino_logs_wager_status_index').on(table.wagerStatus),
        currencyIndex: index('casino_logs_currency_index').on(table.currency),
        amountIndex: index('casino_logs_amount_index').on(table.amount),
        betAmountIndex: index('casino_logs_bet_amount_index').on(table.betAmount)
    })
);

// Type definitions
export type CasinoLog = typeof casinoLogs.$inferSelect;
export type NewCasinoLog = typeof casinoLogs.$inferInsert;
