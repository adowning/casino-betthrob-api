import { pgTable, uuid, varchar, numeric, timestamp, index, jsonb } from 'drizzle-orm/pg-core';
import { users } from './user';

// Transaction table definition - Financial transaction records
export const transactions = pgTable(
    'transactions',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // User relationship
        userId: uuid('user_id')
            .notNull()
            .references(() => users.id),

        // Transaction identification
        relatedId: varchar('related_id', { length: 255 }),
        tnxId: varchar('tnx_id', { length: 255 }).default(''),

        // Financial amounts
        amount: numeric('amount', { precision: 20, scale: 8 }).notNull(),
        beforeAmount: numeric('before_amount', { precision: 20, scale: 8 }).notNull(),
        afterAmount: numeric('after_amount', { precision: 20, scale: 8 }).notNull(),

        // Currency information
        currencyName: varchar('currency_name', { length: 50 }).notNull(),

        // Transaction details
        type: varchar('type', { length: 100 }).notNull(),
        typeDescription: varchar('type_description', { length: 255 }).default(''),

        // Game information
        gameName: varchar('game_name', { length: 255 }).default(''),
        gameId: varchar('game_id', { length: 255 }).default(''),
        path: jsonb('path').$type<string[]>().default([]),

        // Additional metadata
        category: varchar('category', { length: 100 }).default(''),
        provider: varchar('provider', { length: 100 }).default(''),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index for user+currency+type lookups (matches mongoose index)
        userCurrencyTypeIndex: index('transactions_user_currency_type_index').on(
            table.userId,
            table.currencyName,
            table.type
        ),

        // Individual field indexes for performance
        userIdIndex: index('transactions_user_id_index').on(table.userId),
        currencyNameIndex: index('transactions_currency_name_index').on(table.currencyName),
        typeIndex: index('transactions_type_index').on(table.type),
        amountIndex: index('transactions_amount_index').on(table.amount),
        beforeAmountIndex: index('transactions_before_amount_index').on(table.beforeAmount),
        afterAmountIndex: index('transactions_after_amount_index').on(table.afterAmount),

        // Game-related indexes
        gameNameIndex: index('transactions_game_name_index').on(table.gameName),
        gameIdIndex: index('transactions_game_id_index').on(table.gameId),
        providerIndex: index('transactions_provider_index').on(table.provider),
        categoryIndex: index('transactions_category_index').on(table.category),

        // Timestamp indexes
        createdAtIndex: index('transactions_created_at_index').on(table.createdAt),
        updatedAtIndex: index('transactions_updated_at_index').on(table.updatedAt)
    })
);

// Type definitions
export type Transaction = typeof transactions.$inferSelect;
export type NewTransaction = typeof transactions.$inferInsert;
