import { pgTable, uuid, varchar, timestamp, index } from 'drizzle-orm/pg-core';
import { users } from './user';

// Session table definition
export const sessions = pgTable(
    'sessions',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Foreign key to users table
        userId: uuid('user_id')
            .notNull()
            .references(() => users.id, { onDelete: 'cascade' }),

        // Session token
        token: varchar('token', { length: 500 }).notNull(),

        // Expiration time
        expiredTime: timestamp('expired_time').notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index matching mongoose index
        sessionIndex: index('sessions_user_token_index').on(
            table.userId,
            table.token,
            table.createdAt,
            table.updatedAt
        ),

        // Additional useful indexes
        userIdIndex: index('sessions_user_id_index').on(table.userId),
        tokenIndex: index('sessions_token_index').on(table.token),
        expiredTimeIndex: index('sessions_expired_time_index').on(table.expiredTime)
    })
);

// Type definitions
export type Session = typeof sessions.$inferSelect;
export type NewSession = typeof sessions.$inferInsert;
