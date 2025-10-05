import { pgTable, uuid, varchar, numeric, timestamp, index } from 'drizzle-orm/pg-core';
 import { users } from './user';

// NowPay Withdraw Log table definition - NowPay withdrawal transactions
export const nowpayWithdrawLogs = pgTable(
    'nowpay-withdraw-logs',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Relationships
        userId: uuid('user_id')
            .notNull()
            .references(() => users.id),

        // Withdrawal information
        address: varchar('address', { length: 500 }).notNull(),
        amount: numeric('amount', { precision: 20, scale: 8 }).notNull(),
        currency: varchar('currency', { length: 50 }).notNull(),
        extraId: varchar('extra_id', { length: 255 }).default(''),
        fee: numeric('fee', { precision: 20, scale: 8 }).default('0'),
        hash: varchar('hash', { length: 255 }).default(''),

        // Unique identifiers
        withdrawId: varchar('id', { length: 255 }).notNull(),
        batchWithdrawalId: varchar('batch_withdrawal_id', { length: 255 }).default(''),

        // Status and error information
        status: varchar('status', { length: 100 }).default('CREATING'),
        error: varchar('error', { length: 500 }).default(''),

        // Timing information
        requestedAt: varchar('requested_at', { length: 50 }).default(''),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index matching mongoose index
        userWithdrawalIndex: index('nowpay_withdraw_logs_user_withdrawal_index').on(
            table.userId,
            table.address,
            table.amount,
            table.batchWithdrawalId,
            table.currency,
            table.extraId,
            table.withdrawId,
            table.status,
            table.requestedAt,
            table.createdAt,
            table.updatedAt
        ),

        // Individual field indexes for performance
        userIdIndex: index('nowpay_withdraw_logs_user_id_index').on(table.userId),
        addressIndex: index('nowpay_withdraw_logs_address_index').on(table.address),
        amountIndex: index('nowpay_withdraw_logs_amount_index').on(table.amount),
        currencyIndex: index('nowpay_withdraw_logs_currency_index').on(table.currency),
        extraIdIndex: index('nowpay_withdraw_logs_extra_id_index').on(table.extraId),
        withdrawIdIndex: index('nowpay_withdraw_logs_withdraw_id_index').on(table.withdrawId),
        batchWithdrawalIdIndex: index('nowpay_withdraw_logs_batch_withdrawal_id_index').on(table.batchWithdrawalId),
        statusIndex: index('nowpay_withdraw_logs_status_index').on(table.status),
        hashIndex: index('nowpay_withdraw_logs_hash_index').on(table.hash),

        // Timestamp indexes
        createdAtIndex: index('nowpay_withdraw_logs_created_at_index').on(table.createdAt),
        updatedAtIndex: index('nowpay_withdraw_logs_updated_at_index').on(table.updatedAt)
    })
);

// Type definitions
export type NowpayWithdrawLog = typeof nowpayWithdrawLogs.$inferSelect;
export type NewNowpayWithdrawLog = typeof nowpayWithdrawLogs.$inferInsert;
