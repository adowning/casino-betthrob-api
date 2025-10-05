import { pgTable, uuid, varchar, text, boolean, timestamp, uniqueIndex } from 'drizzle-orm/pg-core';

// Help table definition
export const helps = pgTable(
    'helps',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Content identification
        slug: varchar('slug', { length: 255 }).notNull(),
        title: varchar('title', { length: 500 }).notNull(),
        lang: varchar('lang', { length: 10 }).notNull(),

        // Help content
        content: text('content').notNull(),

        // Status
        status: boolean('status').default(true).notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Unique compound index matching mongoose index
        slugLangStatusUnique: uniqueIndex('helps_slug_lang_status_unique').on(table.slug, table.lang, table.status)
    })
);

// Type definitions
export type Help = typeof helps.$inferSelect;
export type NewHelp = typeof helps.$inferInsert;
