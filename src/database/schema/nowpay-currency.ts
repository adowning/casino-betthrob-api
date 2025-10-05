import { pgTable, integer, varchar, boolean, numeric, timestamp, index } from 'drizzle-orm/pg-core';

// NowPay Currency table definition - NowPay supported currencies
export const nowpayCurrencies = pgTable(
    'nowpay-currencies',
    {
        id: integer('id').primaryKey(),
        code: varchar('code', { length: 255 }).notNull(),
        name: varchar('name', { length: 255 }).notNull(),
        enable: boolean('enable').notNull(),
        common: boolean('common').default(false).notNull(),
        walletRegex: varchar('wallet_regex', { length: 500 }).notNull(),
        priority: integer('priority').notNull(),
        extraIdExists: boolean('extra_id_exists').notNull(),
        extraIdRegex: varchar('extra_id_regex', { length: 500 }).default(''),
        logoUrl: varchar('logo_url', { length: 500 }).notNull(),
        track: boolean('track').notNull(),
        cgId: varchar('cg_id', { length: 255 }).notNull(),
        isMaxlimit: boolean('is_maxlimit').notNull(),
        withCode: boolean('with_code').default(false).notNull(),
        withName: boolean('with_name').default(false).notNull(),
        withCgId: boolean('with_cgId').default(false).notNull(),
        status: boolean('status').default(false).notNull(),
        rateCode: varchar('rate_code', { length: 255 }).default(''),
        network: varchar('network', { length: 255 }).default(''),
        usd: numeric('usd', { precision: 20, scale: 8 }).default('0'),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Indexes for common queries
        codeIndex: index('nowpay_currencies_code_index').on(table.code),
        nameIndex: index('nowpay_currencies_name_index').on(table.name),
        enableIndex: index('nowpay_currencies_enable_index').on(table.enable),
        statusIndex: index('nowpay_currencies_status_index').on(table.status),
        priorityIndex: index('nowpay_currencies_priority_index').on(table.priority),
        cgIdIndex: index('nowpay_currencies_cg_id_index').on(table.cgId),
        networkIndex: index('nowpay_currencies_network_index').on(table.network)
    })
);

// Type definitions
export type NowpayCurrency = typeof nowpayCurrencies.$inferSelect;
export type NewNowpayCurrency = typeof nowpayCurrencies.$inferInsert;
