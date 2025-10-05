import { pgTable, uuid, varchar, text, timestamp, index, jsonb } from 'drizzle-orm/pg-core';
import { users } from './user';

// KYC table definition
export const kycs = pgTable(
    'kycs',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // User relationship
        userId: uuid('user_id')
            .references(() => users.id)
            .notNull(),

        // Document images
        frontImg: varchar('front_img', { length: 500 }).notNull(),
        backImg: varchar('back_img', { length: 500 }).default(''),

        // Document details
        type: varchar('type', { length: 100 }).default(''),
        status: varchar('status', { length: 50 })
            .default('pending')
            .notNull()
            .$type<'pending' | 'verified' | 'rejected'>(),
        reason: text('reason').default(''),

        // Country information
        country: jsonb('country').$type<{
            code: string;
            name: string;
        }>(),

        // Action tracking
        actionDate: timestamp('action_date'),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index matching mongoose index
        userIndex: index('kycs_user_index').on(table.userId, table.createdAt, table.updatedAt)
    })
);

// Type definitions
export type Kyc = typeof kycs.$inferSelect;
export type NewKyc = typeof kycs.$inferInsert;
