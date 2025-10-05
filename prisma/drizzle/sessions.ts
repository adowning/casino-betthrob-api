import { pgTable, text, timestamp } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

export const sessions = pgTable('sessions', { id: text('id').default(sql`gen_random_uuid()`).primaryKey(), user_id: text('user_id').notNull(), token: text('token').notNull(), expired_time: timestamp('expired_time', { mode: 'date', precision: 3 }).notNull(), created_at: timestamp('created_at', { mode: 'date', precision: 3 }).defaultNow().notNull(), updated_at: timestamp('updated_at', { mode: 'date', precision: 3 }).defaultNow().notNull() });