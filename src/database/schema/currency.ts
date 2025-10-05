import { pgTable, uuid, varchar, boolean, timestamp, index } from 'drizzle-orm/pg-core';

// Currency table definition
export const currencies = pgTable(
    'currencies',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Basic currency information
        name: varchar('name', { length: 255 }).notNull(),
        icon: varchar('icon', { length: 255 }).notNull(),
        status: boolean('status').default(true).notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index matching mongoose index
        nameIconStatusIndex: index('currencies_name_icon_status_index').on(table.name, table.icon, table.status),

        // Additional useful indexes
        nameIndex: index('currencies_name_index').on(table.name),
        statusIndex: index('currencies_status_index').on(table.status)
    })
);

// Type definitions
export type Currency = typeof currencies.$inferSelect;
export type NewCurrency = typeof currencies.$inferInsert;
