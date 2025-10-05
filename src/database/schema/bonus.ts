import { pgTable, uuid, varchar, numeric, boolean, timestamp, text, jsonb, index } from 'drizzle-orm/pg-core';

// Bonus table definition
export const bonuses = pgTable(
    'bonuses',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Basic bonus information
        name: varchar('name', { length: 255 }).notNull(),
        description: text('description').notNull(),

        // Bonus configuration
        option: varchar('option', { length: 100 }).notNull(),
        percent: numeric('percent', { precision: 10, scale: 4 }).notNull(),
        multiply: numeric('multiply', { precision: 10, scale: 4 }).notNull(),
        bonusCap: numeric('bonus_cap', { precision: 15, scale: 4 }).notNull(),
        minBet: numeric('min_bet', { precision: 15, scale: 4 }).notNull(),
        maxBet: numeric('max_bet', { precision: 15, scale: 4 }).notNull(),

        // Game type restrictions
        slot: boolean('slot').notNull(),
        casino: boolean('casino').notNull(),

        // Status and expiration
        status: boolean('status').notNull(),
        autoCalc: boolean('auto_calc').notNull(),
        expireDate: timestamp('expire_date').notNull(),
        isExpired: boolean('is_expired').default(false).notNull(),

        // Associated content
        banner: varchar('banner', { length: 500 }).notNull(),

        // Additional data
        particularData: jsonb('particular_data').$type<Record<string, unknown>>(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index matching mongoose index for filtering and querying
        statusExpireIsExpiredIndex: index('bonuses_status_expire_isexpired_index').on(
            table.status,
            table.expireDate,
            table.isExpired,
            table.createdAt,
            table.updatedAt
        ),

        // Additional useful indexes
        statusIndex: index('bonuses_status_index').on(table.status),
        isExpiredIndex: index('bonuses_is_expired_index').on(table.isExpired),
        expireDateIndex: index('bonuses_expire_date_index').on(table.expireDate),
        slotIndex: index('bonuses_slot_index').on(table.slot),
        casinoIndex: index('bonuses_casino_index').on(table.casino),
        nameIndex: index('bonuses_name_index').on(table.name)
    })
);

// Type definitions
export type Bonus = typeof bonuses.$inferSelect;
export type NewBonus = typeof bonuses.$inferInsert;
