import { pgTable, uuid, varchar, text, boolean, integer, timestamp, index } from 'drizzle-orm/pg-core';

// Sport table definition
export const sports = pgTable(
    'sports',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Basic information
        image: varchar('image', { length: 255 }).default('sports.png'),
        provider: varchar('provider', { length: 255 }).notNull(),
        gameType: varchar('game_type', { length: 255 }).notNull(),
        productTitle: varchar('product_title', { length: 255 }).notNull(),

        // Provider details
        providerId: integer('provider_id').notNull(),
        productId: integer('product_id').notNull(),
        productCode: integer('product_code').notNull(),

        // Supported currencies
        currency: text('currency').array().notNull(),

        // Status and state
        status: varchar('status', { length: 50 }).notNull(),
        state: boolean('state').default(true).notNull(),

        // Ordering
        order: integer('order').default(0).notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound indexes matching mongoose indexes
        sportSearchIndex: index('sports_search_index').on(
            table.provider,
            table.currency,
            table.status,
            table.providerId,
            table.productId,
            table.productCode,
            table.gameType
        ),

        // Additional useful indexes
        providerIndex: index('sports_provider_index').on(table.provider),
        gameTypeIndex: index('sports_game_type_index').on(table.gameType),
        statusIndex: index('sports_status_index').on(table.status),
        stateIndex: index('sports_state_index').on(table.state),
        providerIdIndex: index('sports_provider_id_index').on(table.providerId),
        productIdIndex: index('sports_product_id_index').on(table.productId),
        productCodeIndex: index('sports_product_code_index').on(table.productCode),
        orderIndex: index('sports_order_index').on(table.order)
    })
);

// Type definitions
export type Sport = typeof sports.$inferSelect;
export type NewSport = typeof sports.$inferInsert;
