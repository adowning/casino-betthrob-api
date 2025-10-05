import { pgTable, text, timestamp } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

export const agCategories = pgTable('ag-categories', { id: text('id').default(sql`gen_random_uuid()`).primaryKey(), category_name: text('category_name').notNull(), category_code: text('category_code').notNull(), status: text('status').default('active').notNull(), created_at: timestamp('created_at', { mode: 'date', precision: 3 }).defaultNow().notNull(), updated_at: timestamp('updated_at', { mode: 'date', precision: 3 }).defaultNow().notNull() });