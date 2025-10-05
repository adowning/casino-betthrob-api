import { pgTable, uuid, numeric, varchar, jsonb, timestamp, index } from 'drizzle-orm/pg-core';
 import { users } from './user';
 import { bonuses } from './bonus';

// Player bonus table definition
export const playerBonuses = pgTable(
    'player_bonuses',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Relationships
        userId: uuid('user_id')
            .notNull()
            .references(() => users.id),
        bonusId: uuid('bonus_id')
            .notNull()
            .references(() => bonuses.id),

        // Bonus tracking
        amount: numeric('amount', { precision: 15, scale: 4 }).default('0').notNull(),
        processAmount: numeric('process_amount', { precision: 15, scale: 4 }).default('0').notNull(),
        goalAmount: numeric('goal_amount', { precision: 15, scale: 4 }).notNull(),

        // Bet tracking
        betsIds: jsonb('bets_ids').$type<string[]>().default([]).notNull(),

        // Status
        status: varchar('status', { length: 50 }).default('pending').notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index matching mongoose index for efficient queries
        statusUserBonusIndex: index('player_bonuses_status_user_bonus_index').on(
            table.status,
            table.userId,
            table.bonusId,
            table.processAmount,
            table.goalAmount,
            table.createdAt,
            table.updatedAt
        ),

        // Additional useful indexes
        userIdIndex: index('player_bonuses_user_id_index').on(table.userId),
        bonusIdIndex: index('player_bonuses_bonus_id_index').on(table.bonusId),
        statusIndex: index('player_bonuses_status_index').on(table.status),
        processAmountIndex: index('player_bonuses_process_amount_index').on(table.processAmount),
        goalAmountIndex: index('player_bonuses_goal_amount_index').on(table.goalAmount)
    })
);

// Type definitions
export type PlayerBonus = typeof playerBonuses.$inferSelect;
export type NewPlayerBonus = typeof playerBonuses.$inferInsert;
