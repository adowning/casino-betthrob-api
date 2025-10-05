import { pgTable, uuid, numeric, timestamp, index } from 'drizzle-orm/pg-core';
 import { users } from './user';
 import { currencies } from './user';

// Balance table definition - User currency balances with turnover tracking
export const balances = pgTable(
    'balances',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Relationships
        userId: uuid('user_id')
            .notNull()
            .references(() => users.id),
        currencyId: uuid('currency_id')
            .notNull()
            .references(() => currencies.id),

        // Financial amounts
        amount: numeric('amount', { precision: 20, scale: 8 }).default('0').notNull(),
        pending: numeric('pending', { precision: 20, scale: 8 }).default('0').notNull(),
        bonus: numeric('bonus', { precision: 20, scale: 8 }).default('0').notNull(),
        withdrawable: numeric('withdrawable', { precision: 20, scale: 8 }).default('0').notNull(),
        turnover: numeric('turnover', { precision: 20, scale: 8 }).default('0').notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index for user+currency lookups (matches mongoose index)
        userCurrencyIndex: index('balances_user_currency_index').on(table.userId, table.currencyId),

        // Individual field indexes for performance
        userIdIndex: index('balances_user_id_index').on(table.userId),
        currencyIdIndex: index('balances_currency_id_index').on(table.currencyId),
        amountIndex: index('balances_amount_index').on(table.amount),
        turnoverIndex: index('balances_turnover_index').on(table.turnover),
        createdAtIndex: index('balances_created_at_index').on(table.createdAt),
        updatedAtIndex: index('balances_updated_at_index').on(table.updatedAt)
    })
);

// Type definitions
export type Balance = typeof balances.$inferSelect;
export type NewBalance = typeof balances.$inferInsert;
