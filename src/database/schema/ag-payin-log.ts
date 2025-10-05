import { pgTable, uuid, varchar, numeric, integer, timestamp, index } from 'drizzle-orm/pg-core';
import { users } from './user';
import { deposits } from './deposit';

// AG Payin Log table definition - AG Payin transactions
export const agPayinLogs = pgTable(
    'ag-payin-logs',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Relationships
        userId: uuid('user_id')
            .notNull()
            .references(() => users.id),
        depositId: uuid('deposit_id')
            .notNull()
            .references(() => deposits.id),

        // Transaction information
        msg: varchar('msg', { length: 500 }).default(''),
        status: integer('status').notNull(),
        orderStatusDesc: varchar('order_status_desc', { length: 255 }).default(''),

        // Amount information
        amount: numeric('amount', { precision: 20, scale: 8 }).notNull(),
        realPayAmount: numeric('real_pay_amount', { precision: 20, scale: 8 }).default('0'),

        // Order identifiers
        merchantOrderId: varchar('merchant_order_id', { length: 255 }).notNull(),
        agOrderId: varchar('ag_order_id', { length: 255 }).notNull(),

        // Payment type and timing
        payType: integer('pay_type').notNull(),
        createTime: integer('create_time').notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index matching mongoose index
        agPayinIndex: index('ag_payin_logs_compound_index').on(
            table.payType,
            table.status,
            table.merchantOrderId,
            table.agOrderId,
            table.amount
        ),

        // Individual field indexes for performance
        userIdIndex: index('ag_payin_logs_user_id_index').on(table.userId),
        depositIdIndex: index('ag_payin_logs_deposit_id_index').on(table.depositId),
        statusIndex: index('ag_payin_logs_status_index').on(table.status),
        amountIndex: index('ag_payin_logs_amount_index').on(table.amount),
        realPayAmountIndex: index('ag_payin_logs_real_pay_amount_index').on(table.realPayAmount),
        merchantOrderIdIndex: index('ag_payin_logs_merchant_order_id_index').on(table.merchantOrderId),
        agOrderIdIndex: index('ag_payin_logs_ag_order_id_index').on(table.agOrderId),
        payTypeIndex: index('ag_payin_logs_pay_type_index').on(table.payType),
        createTimeIndex: index('ag_payin_logs_create_time_index').on(table.createTime),

        // Timestamp indexes
        createdAtIndex: index('ag_payin_logs_created_at_index').on(table.createdAt),
        updatedAtIndex: index('ag_payin_logs_updated_at_index').on(table.updatedAt)
    })
);

// Type definitions
export type AgPayinLog = typeof agPayinLogs.$inferSelect;
export type NewAgPayinLog = typeof agPayinLogs.$inferInsert;
