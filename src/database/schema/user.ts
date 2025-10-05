import { pgTable, uuid, varchar, boolean, integer, timestamp, uniqueIndex, index, jsonb, PgTable } from 'drizzle-orm/pg-core';

// User table definition
export const users: PgTable = pgTable(
    'users',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Basic user information
        username: varchar('username', { length: 255 }).notNull(),
        email: varchar('email', { length: 255 }).notNull(),
        phone: varchar('phone', { length: 50 }).default(''),
        firstName: varchar('first_name', { length: 255 }).default(''),
        lastName: varchar('last_name', { length: 255 }).default(''),

        // Currency and country information
        currencyId: uuid('currency_id').references(() => currencies.id),
        country: jsonb('country').$type<{
            code: string;
            name: string;
        }>(),

        // Verification status
        emailVerified: boolean('email_verified').default(false).notNull(),
        phoneVerified: boolean('phone_verified').default(false).notNull(),
        kycVerified: boolean('kyc_verified').default(false).notNull(),

        // Account information
        depositCount: integer('deposit_count').default(0).notNull(),
        currency: varchar('currency', { length: 10 }).notNull(),

        // Referral system
        invitorId: uuid('invitor_id'),
        inviteCode: varchar('invite_code', { length: 255 }),
        path: jsonb('path').$type<string[]>().default([]).notNull(),

        // Account status
        avatar: varchar('avatar', { length: 255 }).default('avatar1.png').notNull(),
        status: varchar('status', { length: 50 }).default('active').notNull(),
        role: varchar('role', { length: 50 }).default('user').notNull(),

        // Authentication
        password: varchar('password', { length: 255 }).notNull(),

        // Feature flags
        referralInit: boolean('referral_init').default(false).notNull(),
        affiliateInit: boolean('affiliate_init').default(false).notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Unique indexes
        usernameUnique: uniqueIndex('users_username_unique').on(table.username),

        // Compound indexes matching mongoose indexes
        userSearchIndex: index('users_search_index').on(
            table.username,
            table.email,
            table.phone,
            table.status,
            table.invitorId,
            table.inviteCode,
            table.emailVerified,
            table.phoneVerified,
            table.kycVerified,
            table.depositCount,
            table.currency,
            table.createdAt,
            table.updatedAt
        ),

        // Additional useful indexes
        emailIndex: index('users_email_index').on(table.email),
        phoneIndex: index('users_phone_index').on(table.phone),
        statusIndex: index('users_status_index').on(table.status),
        roleIndex: index('users_role_index').on(table.role),
        currencyIndex: index('users_currency_index').on(table.currency),
        invitorIndex: index('users_invitor_index').on(table.invitorId),
        inviteCodeIndex: index('users_invite_code_index').on(table.inviteCode),
        verificationIndex: index('users_verification_index').on(
            table.emailVerified,
            table.phoneVerified,
            table.kycVerified
        ),
        depositCountIndex: index('users_deposit_count_index').on(table.depositCount)
    })
);

// Currency table (referenced by users)
export const currencies: PgTable = pgTable('currencies', {
    id: uuid('id').primaryKey().defaultRandom(),
    code: varchar('code', { length: 10 }).notNull(),
    name: varchar('name', { length: 100 }).notNull(),
    symbol: varchar('symbol', { length: 10 }),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull()
});

// Type definitions
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Currency = typeof currencies.$inferSelect;
export type NewCurrency = typeof currencies.$inferInsert;
