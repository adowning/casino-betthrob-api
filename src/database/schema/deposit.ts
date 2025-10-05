import { pgTable, uuid, varchar, numeric, timestamp, index, jsonb } from 'drizzle-orm/pg-core';
import { users } from './user';
import { currencies } from './user';
import { balances } from './balance';

// Deposit table definition - User deposit records
export const deposits = pgTable(
    'deposits',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Relationships
        userId: uuid('user_id')
            .notNull()
            .references(() => users.id),
        currencyId: uuid('currency_id')
            .notNull()
            .references(() => currencies.id),
        balanceId: uuid('balance_id').references(() => balances.id),

        // Currency information
        currency: varchar('currency', { length: 50 }).notNull(),

        // Financial amounts
        amount: numeric('amount', { precision: 20, scale: 8 }).notNull(),
        actuallyAmount: numeric('actually_amount', { precision: 20, scale: 8 }).default('0'),

        // Payment details
        status: varchar('status', { length: 50 }).notNull(),
        payinType: varchar('payin_type', { length: 100 }).notNull(),
        description: varchar('description', { length: 255 }).default(''),
        gatewayOrderId: varchar('gateway_order_id', { length: 255 }).default(''),

        // Additional data
        data: jsonb('data').$type<Record<string, unknown>>().default({}),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index for user+currency+status lookups (matches mongoose index)
        userCurrencyStatusIndex: index('deposits_user_currency_status_index').on(
            table.userId,
            table.currencyId,
            table.status
        ),

        // Individual field indexes for performance
        userIdIndex: index('deposits_user_id_index').on(table.userId),
        currencyIdIndex: index('deposits_currency_id_index').on(table.currencyId),
        balanceIdIndex: index('deposits_balance_id_index').on(table.balanceId),
        currencyIndex: index('deposits_currency_index').on(table.currency),
        statusIndex: index('deposits_status_index').on(table.status),
        payinTypeIndex: index('deposits_payin_type_index').on(table.payinType),

        // Amount indexes
        amountIndex: index('deposits_amount_index').on(table.amount),
        actuallyAmountIndex: index('deposits_actually_amount_index').on(table.actuallyAmount),

        // Gateway and order tracking
        gatewayOrderIdIndex: index('deposits_gateway_order_id_index').on(table.gatewayOrderId),

        // Timestamp indexes
        createdAtIndex: index('deposits_created_at_index').on(table.createdAt),
        updatedAtIndex: index('deposits_updated_at_index').on(table.updatedAt)
    })
);

// Type definitions
export type Deposit = typeof deposits.$inferSelect;
export type NewDeposit = typeof deposits.$inferInsert;
