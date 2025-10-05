import { pgTable, uuid, varchar, integer, numeric, boolean, timestamp, uniqueIndex, index } from 'drizzle-orm/pg-core';

// VIP tiers table definition
export const vipTiers = pgTable(
    'vip_tiers',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Basic tier information
        tiersName: varchar('tiers_name', { length: 255 }).notNull(),
        icon: varchar('icon', { length: 255 }).notNull(),
        order: integer('order').notNull(),

        // Bonus and cashback settings
        levelUpBonus: numeric('level_up_bonus', { precision: 15, scale: 2 }).default('0').notNull(),
        weeklyCashback: boolean('weekly_cashback').default(false).notNull(),
        weeklyCashbackMin: numeric('weekly_cashback_min', { precision: 15, scale: 2 }).default('0').notNull(),
        weeklyCashbackPercent: numeric('weekly_cashback_percent', { precision: 5, scale: 2 }).default('0').notNull(),
        monthlyCashback: boolean('monthly_cashback').default(false).notNull(),
        monthlyCashbackMin: numeric('monthly_cashback_min', { precision: 15, scale: 2 }).default('0').notNull(),
        monthlyCashbackPercent: numeric('monthly_cashback_percent', { precision: 5, scale: 2 }).default('0').notNull(),

        // Additional benefits
        noFeeWithdrawal: boolean('no_fee_withdrawal').default(false).notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Unique indexes
        tiersNameUnique: uniqueIndex('vip_tiers_tiers_name_unique').on(table.tiersName),

        // Compound indexes matching mongoose indexes
        vipTiersSearchIndex: index('vip_tiers_search_index').on(
            table.tiersName,
            table.icon,
            table.order,
            table.createdAt,
            table.updatedAt
        ),

        // Additional useful indexes
        tiersNameIndex: index('vip_tiers_tiers_name_index').on(table.tiersName),
        iconIndex: index('vip_tiers_icon_index').on(table.icon),
        orderIndex: index('vip_tiers_order_index').on(table.order)
    })
);

// Type definitions
export type VipTier = typeof vipTiers.$inferSelect;
export type NewVipTier = typeof vipTiers.$inferInsert;
