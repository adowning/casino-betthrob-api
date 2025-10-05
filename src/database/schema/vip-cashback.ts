import { pgTable, uuid, varchar, numeric, boolean, timestamp, index } from 'drizzle-orm/pg-core';
import { users } from './user';

// VIP cashback table definition
export const vipCashbacks = pgTable(
    'vip_cashbacks',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Relationships
        userId: uuid('user_id')
            .references(() => users.id)
            .notNull(),
        tiersName: varchar('tiers_name', { length: 255 }).notNull(),

        // Cashback details
        amount: numeric('amount', { precision: 15, scale: 2 }).notNull(),
        claimed: boolean('claimed').default(false).notNull(),
        currency: varchar('currency', { length: 10 }).notNull(),
        type: varchar('type', { length: 50 }).notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound indexes matching mongoose indexes
        vipCashbackSearchIndex: index('vip_cashbacks_search_index').on(
            table.userId,
            table.amount,
            table.currency,
            table.type,
            table.claimed,
            table.createdAt,
            table.updatedAt
        ),

        // Additional useful indexes
        userIdIndex: index('vip_cashbacks_user_id_index').on(table.userId),
        tiersNameIndex: index('vip_cashbacks_tiers_name_index').on(table.tiersName),
        amountIndex: index('vip_cashbacks_amount_index').on(table.amount),
        currencyIndex: index('vip_cashbacks_currency_index').on(table.currency),
        typeIndex: index('vip_cashbacks_type_index').on(table.type),
        claimedIndex: index('vip_cashbacks_claimed_index').on(table.claimed)
    })
);

// Type definitions
export type VipCashback = typeof vipCashbacks.$inferSelect;
export type NewVipCashback = typeof vipCashbacks.$inferInsert;
