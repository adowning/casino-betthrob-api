import { pgTable, uuid, varchar, numeric, boolean, integer, timestamp, index } from 'drizzle-orm/pg-core';
import { users } from './user';

// VIP level up bonus table definition
export const vipLevelUpBonuses = pgTable(
    'vip_level_up_bonuses',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Relationship to users
        userId: uuid('user_id')
            .references(() => users.id)
            .notNull(),

        // Bonus details
        claimed: boolean('claimed').notNull(),
        amount: numeric('amount', { precision: 15, scale: 2 }).notNull(),
        levelName: varchar('level_name', { length: 255 }).notNull(),
        levelXp: integer('level_xp').notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound indexes matching mongoose indexes
        vipLevelUpBonusSearchIndex: index('vip_level_up_bonuses_search_index').on(
            table.userId,
            table.claimed,
            table.amount,
            table.levelXp,
            table.levelName,
            table.createdAt,
            table.updatedAt
        ),

        // Additional useful indexes
        userIdIndex: index('vip_level_up_bonuses_user_id_index').on(table.userId),
        claimedIndex: index('vip_level_up_bonuses_claimed_index').on(table.claimed),
        amountIndex: index('vip_level_up_bonuses_amount_index').on(table.amount),
        levelNameIndex: index('vip_level_up_bonuses_level_name_index').on(table.levelName),
        levelXpIndex: index('vip_level_up_bonuses_level_xp_index').on(table.levelXp)
    })
);

// Type definitions
export type VipLevelUpBonus = typeof vipLevelUpBonuses.$inferSelect;
export type NewVipLevelUpBonus = typeof vipLevelUpBonuses.$inferInsert;
