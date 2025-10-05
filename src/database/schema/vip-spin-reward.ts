import { pgTable, uuid, varchar, numeric, boolean, timestamp, index } from 'drizzle-orm/pg-core';
import { users } from './user';

// VIP spin reward table definition
export const vipSpinRewards = pgTable(
    'vip_spin_rewards',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Relationship to users
        userId: uuid('user_id')
            .references(() => users.id)
            .notNull(),

        // Reward details
        amount: numeric('amount', { precision: 15, scale: 2 }).notNull(),
        claimed: boolean('claimed').default(false).notNull(),
        currency: varchar('currency', { length: 10 }).notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound indexes matching mongoose indexes
        vipSpinRewardSearchIndex: index('vip_spin_rewards_search_index').on(
            table.userId,
            table.amount,
            table.currency,
            table.claimed,
            table.createdAt,
            table.updatedAt
        ),

        // Additional useful indexes
        userIdIndex: index('vip_spin_rewards_user_id_index').on(table.userId),
        amountIndex: index('vip_spin_rewards_amount_index').on(table.amount),
        currencyIndex: index('vip_spin_rewards_currency_index').on(table.currency),
        claimedIndex: index('vip_spin_rewards_claimed_index').on(table.claimed)
    })
);

// Type definitions
export type VipSpinReward = typeof vipSpinRewards.$inferSelect;
export type NewVipSpinReward = typeof vipSpinRewards.$inferInsert;
