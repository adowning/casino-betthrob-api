import { pgTable, uuid, varchar, text, timestamp, uniqueIndex, index } from 'drizzle-orm/pg-core';

// Affiliate table definition
export const affiliates = pgTable(
    'affiliates',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Basic affiliate information
        username: varchar('username', { length: 255 }).notNull(),
        firstName: varchar('first_name', { length: 255 }).notNull(),
        lastName: varchar('last_name', { length: 255 }).notNull(),
        email: varchar('email', { length: 255 }).notNull(),

        // Referral system
        referralCode: varchar('referral_code', { length: 255 }).notNull(),
        parentId: uuid('parent_id'),
        path: text('path').array().default([]).notNull(),

        // Account status and role
        status: varchar('status', { length: 50 }).default('active').notNull(),
        role: varchar('role', { length: 50 }).default('affiliate').notNull(),

        // Authentication
        password: varchar('password', { length: 255 }).notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Unique indexes
        usernameUnique: uniqueIndex('affiliates_username_unique').on(table.username),
        emailUnique: uniqueIndex('affiliates_email_unique').on(table.email),
        referralCodeUnique: uniqueIndex('affiliates_referral_code_unique').on(table.referralCode),

        // Compound indexes matching mongoose indexes
        affiliateSearchIndex: index('affiliates_search_index').on(
            table.username,
            table.email,
            table.parentId,
            table.path,
            table.referralCode,
            table.status,
            table.role,
            table.createdAt,
            table.updatedAt
        ),

        // Additional useful indexes
        emailIndex: index('affiliates_email_index').on(table.email),
        parentIdIndex: index('affiliates_parent_id_index').on(table.parentId),
        referralCodeIndex: index('affiliates_referral_code_index').on(table.referralCode),
        statusIndex: index('affiliates_status_index').on(table.status),
        roleIndex: index('affiliates_role_index').on(table.role)
    })
);

// Type definitions
export type Affiliate = typeof affiliates.$inferSelect;
export type NewAffiliate = typeof affiliates.$inferInsert;
