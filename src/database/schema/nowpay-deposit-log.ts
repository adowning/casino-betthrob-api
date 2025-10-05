import { pgTable, uuid, varchar, numeric, boolean, timestamp, index } from 'drizzle-orm/pg-core';
 import { users } from './user';
 import { deposits } from './deposit';

// NowPay Deposit Log table definition - NowPay deposit transactions
export const nowpayDepositLogs = pgTable(
    'nowpay-deposit-logs',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Relationships
        userId: uuid('user_id')
            .notNull()
            .references(() => users.id),
        depositId: uuid('deposit_id')
            .notNull()
            .references(() => deposits.id),

        // Payment information
        paymentId: varchar('payment_id', { length: 255 }).notNull(),
        paymentStatus: varchar('payment_status', { length: 100 }).notNull(),
        payAddress: varchar('pay_address', { length: 500 }).notNull(),

        // Amount information
        priceAmount: numeric('price_amount', { precision: 20, scale: 8 }).notNull(),
        priceCurrency: varchar('price_currency', { length: 50 }).notNull(),
        payAmount: numeric('pay_amount', { precision: 20, scale: 8 }).notNull(),
        amountReceived: numeric('amount_received', { precision: 20, scale: 8 }).notNull(),
        payCurrency: varchar('pay_currency', { length: 50 }).notNull(),

        // Order information
        orderId: varchar('order_id', { length: 255 }).notNull(),
        orderDescription: varchar('order_description', { length: 500 }).notNull(),
        purchaseId: varchar('purchase_id', { length: 255 }).notNull(),

        // Additional payment data
        payinExtraId: varchar('payin_extra_id', { length: 255 }).default(''),
        ipnCallbackUrl: varchar('ipn_callback_url', { length: 500 }).notNull(),
        customerEmail: varchar('customer_email', { length: 255 }).default(''),

        // Network and blockchain data
        smartContract: varchar('smart_contract', { length: 255 }).default(''),
        network: varchar('network', { length: 100 }).default(''),
        networkPrecision: varchar('network_precision', { length: 50 }).default(''),

        // Timing information
        timeLimit: varchar('time_limit', { length: 50 }).default(''),
        expirationEstimateDate: varchar('expiration_estimate_date', { length: 50 }).notNull(),
        validUntil: varchar('valid_until', { length: 50 }).notNull(),

        // Rate and fee information
        burningPercent: varchar('burning_percent', { length: 50 }).default(''),
        isFixedRate: boolean('is_fixed_rate').notNull(),
        isFeePaidByUser: boolean('is_fee_paid_by_user').notNull(),

        // Product and type information
        type: varchar('type', { length: 100 }).notNull(),
        product: varchar('product', { length: 100 }).notNull(),

        // Origin tracking
        originIp: varchar('origin_ip', { length: 100 }).notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index matching mongoose index
        userPaymentStatusIndex: index('nowpay_deposit_logs_user_payment_status_index').on(
            table.userId,
            table.paymentId,
            table.paymentStatus
        ),

        // Individual field indexes for performance
        userIdIndex: index('nowpay_deposit_logs_user_id_index').on(table.userId),
        depositIdIndex: index('nowpay_deposit_logs_deposit_id_index').on(table.depositId),
        paymentIdIndex: index('nowpay_deposit_logs_payment_id_index').on(table.paymentId),
        paymentStatusIndex: index('nowpay_deposit_logs_payment_status_index').on(table.paymentStatus),
        payAddressIndex: index('nowpay_deposit_logs_pay_address_index').on(table.payAddress),
        orderIdIndex: index('nowpay_deposit_logs_order_id_index').on(table.orderId),
        purchaseIdIndex: index('nowpay_deposit_logs_purchase_id_index').on(table.purchaseId),
        networkIndex: index('nowpay_deposit_logs_network_index').on(table.network),
        typeIndex: index('nowpay_deposit_logs_type_index').on(table.type),
        productIndex: index('nowpay_deposit_logs_product_index').on(table.product),
        originIpIndex: index('nowpay_deposit_logs_origin_ip_index').on(table.originIp),

        // Timestamp indexes
        createdAtIndex: index('nowpay_deposit_logs_created_at_index').on(table.createdAt),
        updatedAtIndex: index('nowpay_deposit_logs_updated_at_index').on(table.updatedAt)
    })
);

// Type definitions
export type NowpayDepositLog = typeof nowpayDepositLogs.$inferSelect;
export type NewNowpayDepositLog = typeof nowpayDepositLogs.$inferInsert;
