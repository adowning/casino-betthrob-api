import { pgTable, text, integer, timestamp } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

export const vipLevels = pgTable('vip_levels', { id: text('id').default(sql`gen_random_uuid()`).primaryKey(), parent_id: text('parent_id').notNull(), level_name: text('level_name').notNull(), xp: integer('xp').notNull(), created_at: timestamp('created_at', { mode: 'date', precision: 3 }).defaultNow().notNull(), updated_at: timestamp('updated_at', { mode: 'date', precision: 3 }).defaultNow().notNull() });