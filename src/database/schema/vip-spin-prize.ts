import { pgTable, uuid, jsonb, timestamp, index } from 'drizzle-orm/pg-core';
import { vipTiers } from './vip-tiers';

// VIP spin prize table definition
export const vipSpinPrizes = pgTable(
    'vip_spin_prizes',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Relationship to VIP tiers
        tiersId: uuid('tiers_id')
            .references(() => vipTiers.id)
            .notNull(),

        // Prizes configuration - array of objects with id, amount, and probability
        prizes: jsonb('prizes')
            .$type<
                Array<{
                    id: string;
                    amount: number;
                    probability: number;
                }>
            >()
            .notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Indexes matching mongoose indexes
        vipSpinPrizeSearchIndex: index('vip_spin_prizes_search_index').on(
            table.tiersId,
            table.createdAt,
            table.updatedAt
        ),

        // Additional useful indexes
        tiersIdIndex: index('vip_spin_prizes_tiers_id_index').on(table.tiersId)
    })
);

// Type definitions
export type VipSpinPrize = typeof vipSpinPrizes.$inferSelect;
export type NewVipSpinPrize = typeof vipSpinPrizes.$inferInsert;
