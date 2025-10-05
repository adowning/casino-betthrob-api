import { pgTable, uuid, varchar, numeric, timestamp, index, uniqueIndex } from 'drizzle-orm/pg-core';
 import { users } from './user';

// Referral code table definition
export const referralCodes = pgTable(
    'referral_codes',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // User relationship
        userId: uuid('user_id')
            .notNull()
            .references(() => users.id),

        // Referral code details
        code: varchar('code', { length: 255 }).notNull(),
        name: varchar('name', { length: 255 }).default('').notNull(),
        commissionRate: numeric('commission_rate', { precision: 5, scale: 4 }).notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Unique index on code to ensure uniqueness
        codeUnique: uniqueIndex('referral_codes_code_unique').on(table.code),

        // Index matching mongoose pattern but with correct fields
        userIdIndex: index('referral_codes_user_id_index').on(table.userId),

        // Additional useful indexes
        commissionRateIndex: index('referral_codes_commission_rate_index').on(table.commissionRate),
        nameIndex: index('referral_codes_name_index').on(table.name),
        userCommissionIndex: index('referral_codes_user_commission_index').on(table.userId, table.commissionRate)
    })
);

// Type definitions
export type ReferralCode = typeof referralCodes.$inferSelect;
export type NewReferralCode = typeof referralCodes.$inferInsert;
