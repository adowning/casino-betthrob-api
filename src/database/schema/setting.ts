import { pgTable, uuid, varchar, integer, numeric, jsonb, timestamp } from 'drizzle-orm/pg-core';

// Setting table definition
export const settings = pgTable('settings', {
    id: uuid('id').primaryKey().defaultRandom(),

    // Basic setting information
    name: varchar('name', { length: 255 }).default('setting').notNull(),

    // Referral system settings
    referralCodeCount: integer('referral_code_count').default(20).notNull(),
    referralCommissionRate: numeric('referral_commission_rate', { precision: 5, scale: 4 }).default('0.25').notNull(),

    // VIP level configuration - array of objects with min, max, vip, name
    vipLevel: jsonb('vip_level')
        .$type<
            Array<{
                min: number;
                max: number;
                vip: number;
                name: string;
            }>
        >()
        .default([
            {
                min: 0,
                max: 1,
                vip: 0,
                name: 'iron'
            }
        ])
        .notNull(),

    // Commission structure - object with master, affiliate, subAffiliate
    commission: jsonb('commission')
        .$type<{
            master: number;
            affiliate: number;
            subAffiliate: number;
        }>()
        .default({
            master: 30,
            affiliate: 20,
            subAffiliate: 10
        })
        .notNull(),

    // Currency rates - flexible object for different currencies
    rates: jsonb('rates').$type<Record<string, number>>().default({ USD: 1 }).notNull(),

    // Timestamps
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull()
});

// Type definitions
export type Setting = typeof settings.$inferSelect;
export type NewSetting = typeof settings.$inferInsert;
