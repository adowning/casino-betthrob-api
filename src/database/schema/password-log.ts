import { pgTable, uuid, varchar, text, timestamp, index, jsonb } from 'drizzle-orm/pg-core';
import { users } from './user';

// Password log table definition
export const passwordLogs = pgTable(
    'password_logs',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Foreign keys to users table
        userId: uuid('user_id')
            .notNull()
            .references(() => users.id, { onDelete: 'cascade' }),
        actorId: uuid('actor_id')
            .notNull()
            .references(() => users.id, { onDelete: 'cascade' }),

        // Request information
        ip: varchar('ip', { length: 100 }).default(''),
        userAgent: text('user_agent').notNull(),

        // Device and browser information
        device: varchar('device', { length: 50 }).notNull(),
        os: varchar('os', { length: 100 }).default('Unknown').notNull(),
        browser: varchar('browser', { length: 100 }).default('Unknown').notNull(),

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
        passwordLogIndex: index('password_logs_user_actor_index').on(
            table.userId,
            table.actorId,
            table.ip,
            table.device,
            table.createdAt,
            table.updatedAt
        ),

        // Additional useful indexes
        userIdIndex: index('password_logs_user_id_index').on(table.userId),
        actorIdIndex: index('password_logs_actor_id_index').on(table.actorId),
        ipIndex: index('password_logs_ip_index').on(table.ip),
        deviceIndex: index('password_logs_device_index').on(table.device),
        createdAtIndex: index('password_logs_created_at_index').on(table.createdAt)
    })
);

// Type definitions
export type PasswordLog = typeof passwordLogs.$inferSelect;
export type NewPasswordLog = typeof passwordLogs.$inferInsert;
