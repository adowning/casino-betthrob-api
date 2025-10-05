import { pgTable, uuid, varchar, numeric, timestamp, index } from 'drizzle-orm/pg-core';
import { affiliates } from './affiliate';

// Affiliate log table definition
export const affiliateLogs = pgTable(
    'affiliate_logs',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Relationships
        invitorId: uuid('invitor_id')
            .references(() => affiliates.id)
            .notNull(),
        childId: uuid('child_id')
            .references(() => affiliates.id)
            .notNull(),

        // Referral information
        referralCode: varchar('referral_code', { length: 255 }).notNull(),
        currency: varchar('currency', { length: 10 }).notNull(),

        // Financial tracking
        betAmount: numeric('bet_amount', { precision: 15, scale: 2 }).default('0').notNull(),
        commissionAmount: numeric('commission_amount', { precision: 15, scale: 2 }).default('0').notNull(),
        commissionWager: numeric('commission_wager', { precision: 15, scale: 2 }).default('0').notNull(),
        totalReferralAmount: numeric('total_referral_amount', { precision: 15, scale: 2 }).default('0').notNull(),
        referralAmount: numeric('referral_amount', { precision: 15, scale: 2 }).default('0').notNull(),
        referralWager: numeric('referral_wager', { precision: 15, scale: 2 }).default('0').notNull(),
        lastVipLevelAmount: numeric('last_vip_level_amount', { precision: 15, scale: 2 }).default('0').notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound indexes matching mongoose indexes
        affiliateLogSearchIndex: index('affiliate_logs_search_index').on(
            table.invitorId,
            table.childId,
            table.referralCode,
            table.currency,
            table.createdAt,
            table.updatedAt
        ),

        // Additional useful indexes
        invitorIdIndex: index('affiliate_logs_invitor_id_index').on(table.invitorId),
        childIdIndex: index('affiliate_logs_child_id_index').on(table.childId),
        referralCodeIndex: index('affiliate_logs_referral_code_index').on(table.referralCode),
        currencyIndex: index('affiliate_logs_currency_index').on(table.currency)
    })
);

// Type definitions
export type AffiliateLog = typeof affiliateLogs.$inferSelect;
export type NewAffiliateLog = typeof affiliateLogs.$inferInsert;
