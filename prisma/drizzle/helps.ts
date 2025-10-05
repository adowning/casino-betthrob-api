import { pgTable, text, boolean, timestamp } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

export const helps = pgTable('helps', { id: text('id').default(sql`gen_random_uuid()`).primaryKey(), slug: text('slug').notNull(), title: text('title').notNull(), lang: text('lang').notNull(), content: text('content').notNull(), status: boolean('status').default(true).notNull(), created_at: timestamp('created_at', { mode: 'date', precision: 3 }).defaultNow().notNull(), updated_at: timestamp('updated_at', { mode: 'date', precision: 3 }).defaultNow().notNull() });