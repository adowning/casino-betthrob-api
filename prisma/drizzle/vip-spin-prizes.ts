import { pgTable, text, jsonb, timestamp } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

export const vipSpinPrizes = pgTable('vip_spin_prizes', { id: text('id').default(sql`gen_random_uuid()`).primaryKey(), tiers_id: text('tiers_id').notNull(), prizes: jsonb('prizes').notNull(), created_at: timestamp('created_at', { mode: 'date', precision: 3 }).defaultNow().notNull(), updated_at: timestamp('updated_at', { mode: 'date', precision: 3 }).defaultNow().notNull() });