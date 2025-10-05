import { pgTable, uuid, varchar, boolean, integer, timestamp, index } from 'drizzle-orm/pg-core';

// Banner table definition
export const banners = pgTable(
    'banners',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Banner content
        image: varchar('image', { length: 500 }).notNull(),

        // Display configuration
        order: integer('order').default(0).notNull(),
        status: boolean('status').default(true).notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index matching mongoose index for pagination and sorting
        orderIndex: index('banners_order_index').on(table.order, table.createdAt, table.updatedAt),

        // Additional useful indexes
        statusIndex: index('banners_status_index').on(table.status),
        orderStatusIndex: index('banners_order_status_index').on(table.order, table.status)
    })
);

// Type definitions
export type Banner = typeof banners.$inferSelect;
export type NewBanner = typeof banners.$inferInsert;
