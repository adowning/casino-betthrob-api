import { pgTable, uuid, varchar, text, boolean, timestamp, index, jsonb } from 'drizzle-orm/pg-core';
import { users } from './user';

// Auth log table definition
export const authLogs = pgTable(
    'auth_logs',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Foreign key to users table
        userId: uuid('user_id')
            .notNull()
            .references(() => users.id, { onDelete: 'cascade' }),

        // Request information
        ip: varchar('ip', { length: 100 }).default(''),
        userAgent: text('user_agent').notNull(),

        // Device and browser information
        device: varchar('device', { length: 50 }).notNull(),
        os: varchar('os', { length: 100 }).default('Unknown').notNull(),
        browser: varchar('browser', { length: 100 }).default('Unknown').notNull(),

        // Session status
        endReason: varchar('end_reason', { length: 255 }).default(''),
        isLive: boolean('is_live').default(true).notNull(),

        // Geographic information
        country: jsonb('country').$type<{
            code: string;
            name: string;
        }>(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index matching mongoose index
        authLogIndex: index('auth_logs_user_device_index').on(
            table.userId,
            table.ip,
            table.device,
            table.endReason,
            table.createdAt,
            table.updatedAt
        ),

        // Additional useful indexes
        userIdIndex: index('auth_logs_user_id_index').on(table.userId),
        ipIndex: index('auth_logs_ip_index').on(table.ip),
        deviceIndex: index('auth_logs_device_index').on(table.device),
        endReasonIndex: index('auth_logs_end_reason_index').on(table.endReason),
        isLiveIndex: index('auth_logs_is_live_index').on(table.isLive),
        createdAtIndex: index('auth_logs_created_at_index').on(table.createdAt)
    })
);

// Type definitions
export type AuthLog = typeof authLogs.$inferSelect;
export type NewAuthLog = typeof authLogs.$inferInsert;
