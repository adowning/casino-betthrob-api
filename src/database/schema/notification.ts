import { pgTable, uuid, varchar, text, boolean, timestamp, index } from 'drizzle-orm/pg-core';

// Notification table definition
export const notifications = pgTable(
    'notifications',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Notification content
        title: varchar('title', { length: 500 }).notNull(),
        content: text('content').notNull(),
        banner: varchar('banner', { length: 500 }).default(''),
        link: varchar('link', { length: 500 }).default(''),
        category: varchar('category', { length: 100 }).notNull(),

        // Status and visibility
        status: boolean('status').default(true).notNull(),

        // User tracking arrays (stored as JSON arrays)
        viewers: text('viewers').array().default([]).notNull().$type<string[]>(),
        deleted: text('deleted').array().default([]).notNull().$type<string[]>(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index matching mongoose index
        timeIndex: index('notifications_time_index').on(table.createdAt, table.updatedAt)
    })
);

// Type definitions
export type Notification = typeof notifications.$inferSelect;
export type NewNotification = typeof notifications.$inferInsert;
