import { pgTable, uuid, varchar, timestamp, index } from 'drizzle-orm/pg-core';

// AG Category table definition
export const agCategories = pgTable(
    'ag-categories',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Category information
        categoryName: varchar('category_name', { length: 255 }).notNull(),
        categoryCode: varchar('category_code', { length: 255 }).notNull(),
        status: varchar('status', { length: 50 }).default('active'),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound indexes matching mongoose indexes
        categorySearchIndex: index('ag_categories_search_index').on(
            table.categoryName,
            table.categoryCode,
            table.status
        ),

        // Additional useful indexes
        categoryNameIndex: index('ag_categories_category_name_index').on(table.categoryName),
        categoryCodeIndex: index('ag_categories_category_code_index').on(table.categoryCode),
        statusIndex: index('ag_categories_status_index').on(table.status)
    })
);

// Type definitions
export type AgCategory = typeof agCategories.$inferSelect;
export type NewAgCategory = typeof agCategories.$inferInsert;
