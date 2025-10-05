import { pgTable, uuid, varchar, numeric, integer, boolean, timestamp, index } from 'drizzle-orm/pg-core';
 import { users } from './user';
 import { withdraws } from './withdraw';

// AG Payout Log table definition - AG Payout transactions
export const agPayoutLogs = pgTable(
    'ag-payout-logs',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Relationships
        userId: uuid('user_id')
            .notNull()
            .references(() => users.id),
        withdrawId: uuid('withdraw_id')
            .notNull()
            .references(() => withdraws.id),

        // Transaction information
        msg: varchar('msg', { length: 500 }).default(''),
        status: integer('status').notNull(),
        statusDesc: varchar('status_desc', { length: 255 }).default(''),

        // Amount information
        amount: numeric('amount', { precision: 20, scale: 8 }).notNull(),

        // Order identifiers
        merchantOrderId: varchar('merchant_order_id', { length: 255 }).notNull(),
        agOrderId: varchar('ag_order_id', { length: 255 }).notNull(),

        // Payment type and timing
        payType: integer('pay_type').notNull(),
        createTime: integer('create_time').notNull(),

        // User verification information
        userCert: varchar('user_cert', { length: 255 }).default(''),
        userName: varchar('user_name', { length: 255 }).default(''),
        validateUserCert: boolean('validate_user_cert').default(false),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index matching mongoose index
        agPayoutIndex: index('ag_payout_logs_compound_index').on(
            table.payType,
            table.status,
            table.merchantOrderId,
            table.agOrderId,
            table.amount
        ),

        // Individual field indexes for performance
        userIdIndex: index('ag_payout_logs_user_id_index').on(table.userId),
        withdrawIdIndex: index('ag_payout_logs_withdraw_id_index').on(table.withdrawId),
        statusIndex: index('ag_payout_logs_status_index').on(table.status),
        amountIndex: index('ag_payout_logs_amount_index').on(table.amount),
        merchantOrderIdIndex: index('ag_payout_logs_merchant_order_id_index').on(table.merchantOrderId),
        agOrderIdIndex: index('ag_payout_logs_ag_order_id_index').on(table.agOrderId),
        payTypeIndex: index('ag_payout_logs_pay_type_index').on(table.payType),
        createTimeIndex: index('ag_payout_logs_create_time_index').on(table.createTime),
        userCertIndex: index('ag_payout_logs_user_cert_index').on(table.userCert),
        userNameIndex: index('ag_payout_logs_user_name_index').on(table.userName),
        validateUserCertIndex: index('ag_payout_logs_validate_user_cert_index').on(table.validateUserCert),

        // Timestamp indexes
        createdAtIndex: index('ag_payout_logs_created_at_index').on(table.createdAt),
        updatedAtIndex: index('ag_payout_logs_updated_at_index').on(table.updatedAt)
    })
);

// Type definitions
export type AgPayoutLog = typeof agPayoutLogs.$inferSelect;
export type NewAgPayoutLog = typeof agPayoutLogs.$inferInsert;
