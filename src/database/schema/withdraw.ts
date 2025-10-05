import { pgTable, uuid, varchar, numeric, timestamp, index, jsonb } from 'drizzle-orm/pg-core';
import { users } from './user';
import { currencies } from './user';

// Withdraw table definition - User withdrawal records
export const withdraws = pgTable(
    'withdraws',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Relationships
        userId: uuid('user_id')
            .notNull()
            .references(() => users.id),
        currencyId: uuid('currency_id')
            .notNull()
            .references(() => currencies.id),

        // Currency information
        currency: varchar('currency', { length: 50 }).notNull(),

        // Financial amounts
        amount: numeric('amount', { precision: 20, scale: 8 }).notNull(),

        // Withdrawal details
        status: varchar('status', { length: 50 }).notNull(),
        payoutType: varchar('payout_type', { length: 100 }).notNull(),
        description: varchar('description', { length: 255 }).default(''),
        gatewayOrderId: varchar('gateway_order_id', { length: 255 }).default(''),

        // Additional data (for storing fromCurrency, toCurrency, etc.)
        data: jsonb('data').$type<Record<string, unknown>>().default({}),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index for user+currency+status lookups (matches mongoose index)
        userCurrencyStatusIndex: index('withdraws_user_currency_status_index').on(
            table.userId,
            table.currencyId,
            table.status
        ),

        // Individual field indexes for performance
        userIdIndex: index('withdraws_user_id_index').on(table.userId),
        currencyIdIndex: index('withdraws_currency_id_index').on(table.currencyId),
        currencyIndex: index('withdraws_currency_index').on(table.currency),
        statusIndex: index('withdraws_status_index').on(table.status),
        payoutTypeIndex: index('withdraws_payout_type_index').on(table.payoutType),

        // Amount index
        amountIndex: index('withdraws_amount_index').on(table.amount),

        // Gateway and order tracking
        gatewayOrderIdIndex: index('withdraws_gateway_order_id_index').on(table.gatewayOrderId),

        // Timestamp indexes
        createdAtIndex: index('withdraws_created_at_index').on(table.createdAt),
        updatedAtIndex: index('withdraws_updated_at_index').on(table.updatedAt)
    })
);

// Type definitions
export type Withdraw = typeof withdraws.$inferSelect;
export type NewWithdraw = typeof withdraws.$inferInsert;
