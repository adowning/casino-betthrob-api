import { pgTable, text, integer, boolean, timestamp } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

export const banners = pgTable('banners', { id: text('id').default(sql`gen_random_uuid()`).primaryKey(), image: text('image').notNull(), order: integer('order').default(0).notNull(), status: boolean('status').default(true).notNull(), created_at: timestamp('created_at', { mode: 'date', precision: 3 }).defaultNow().notNull(), updated_at: timestamp('updated_at', { mode: 'date', precision: 3 }).defaultNow().notNull() });