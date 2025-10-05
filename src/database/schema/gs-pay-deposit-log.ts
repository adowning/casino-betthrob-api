import { pgTable, uuid, varchar, numeric, integer, timestamp, index, jsonb } from 'drizzle-orm/pg-core';
import { users } from './user';
import { deposits } from './deposit';

// GS Pay Deposit Log table definition - GS Pay deposit transactions
export const gsPayDepositLogs = pgTable(
    'gs-pay-deposit-logs',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Relationships
        userId: uuid('user_id')
            .notNull()
            .references(() => users.id),
        depositId: uuid('deposit_id')
            .notNull()
            .references(() => deposits.id),

        // Merchant and system references
        merchantRef: varchar('merchant_ref', { length: 255 }).notNull(),
        systemRef: varchar('system_ref', { length: 255 }).notNull(),

        // Amount information
        amount: numeric('amount', { precision: 20, scale: 8 }).notNull(),
        fee: numeric('fee', { precision: 20, scale: 8 }).default('0'),
        payAmount: numeric('pay_amount', { precision: 20, scale: 8 }).default('0'),

        // Status and timing
        status: integer('status').notNull(),
        successTime: varchar('success_time', { length: 50 }).default(''),

        // Payment details
        payurl: varchar('payurl', { length: 500 }).default(''),
        extendParams: varchar('extend_params', { length: 500 }).default(''),

        // Product information
        product: varchar('product', { length: 100 }).notNull(),
        productRef: varchar('product_ref', { length: 255 }).default(''),
        fiatCurrency: varchar('fiat_currency', { length: 50 }).default(''),

        // Additional data
        extra: jsonb('extra').$type<Record<string, unknown>>().default({}),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index matching mongoose index
        gsPayDepositIndex: index('gs_pay_deposit_logs_compound_index').on(
            table.userId,
            table.depositId,
            table.merchantRef,
            table.systemRef,
            table.amount,
            table.fee,
            table.status,
            table.successTime,
            table.product
        ),

        // Individual field indexes for performance
        userIdIndex: index('gs_pay_deposit_logs_user_id_index').on(table.userId),
        depositIdIndex: index('gs_pay_deposit_logs_deposit_id_index').on(table.depositId),
        merchantRefIndex: index('gs_pay_deposit_logs_merchant_ref_index').on(table.merchantRef),
        systemRefIndex: index('gs_pay_deposit_logs_system_ref_index').on(table.systemRef),
        amountIndex: index('gs_pay_deposit_logs_amount_index').on(table.amount),
        feeIndex: index('gs_pay_deposit_logs_fee_index').on(table.fee),
        statusIndex: index('gs_pay_deposit_logs_status_index').on(table.status),
        productIndex: index('gs_pay_deposit_logs_product_index').on(table.product),
        fiatCurrencyIndex: index('gs_pay_deposit_logs_fiat_currency_index').on(table.fiatCurrency),

        // Timestamp indexes
        createdAtIndex: index('gs_pay_deposit_logs_created_at_index').on(table.createdAt),
        updatedAtIndex: index('gs_pay_deposit_logs_updated_at_index').on(table.updatedAt)
    })
);

// Type definitions
export type GsPayDepositLog = typeof gsPayDepositLogs.$inferSelect;
export type NewGsPayDepositLog = typeof gsPayDepositLogs.$inferInsert;
