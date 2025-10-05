import { pgTable, uuid, varchar, integer, timestamp, index } from 'drizzle-orm/pg-core';
import { vipTiers } from './vip-tiers';

// VIP levels table definition
export const vipLevels = pgTable(
    'vip_levels',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Relationship to VIP tiers
        parentId: uuid('parent_id')
            .references(() => vipTiers.id)
            .notNull(),

        // Level information
        levelName: varchar('level_name', { length: 255 }).notNull(),
        xp: integer('xp').notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound indexes matching mongoose indexes
        vipLevelSearchIndex: index('vip_levels_search_index').on(
            table.levelName,
            table.xp,
            table.createdAt,
            table.updatedAt
        ),

        // Additional useful indexes
        parentIdIndex: index('vip_levels_parent_id_index').on(table.parentId),
        levelNameIndex: index('vip_levels_level_name_index').on(table.levelName),
        xpIndex: index('vip_levels_xp_index').on(table.xp)
    })
);

// Type definitions
export type VipLevel = typeof vipLevels.$inferSelect;
export type NewVipLevel = typeof vipLevels.$inferInsert;
