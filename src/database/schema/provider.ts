import { pgTable, uuid, varchar, text, integer, timestamp, index } from 'drizzle-orm/pg-core';

// Provider table definition
export const providers = pgTable(
    'providers',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Provider information
        provider: varchar('provider', { length: 255 }).notNull(),
        providerId: integer('provider_id').notNull(),
        productId: integer('product_id').notNull(),
        productCode: integer('product_code').notNull(),
        gameType: varchar('game_type', { length: 255 }).notNull(),
        productTitle: varchar('product_title', { length: 255 }).notNull(),

        // Supported currencies
        currency: text('currency').array().notNull(),

        // Status
        status: varchar('status', { length: 50 }).notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound indexes matching mongoose indexes
        providerSearchIndex: index('providers_search_index').on(
            table.provider,
            table.currency,
            table.status,
            table.providerId,
            table.productId,
            table.productCode,
            table.gameType
        ),

        // Additional useful indexes
        providerIndex: index('providers_provider_index').on(table.provider),
        statusIndex: index('providers_status_index').on(table.status),
        providerIdIndex: index('providers_provider_id_index').on(table.providerId),
        productIdIndex: index('providers_product_id_index').on(table.productId),
        productCodeIndex: index('providers_product_code_index').on(table.productCode),
        gameTypeIndex: index('providers_game_type_index').on(table.gameType)
    })
);

// Type definitions
export type Provider = typeof providers.$inferSelect;
export type NewProvider = typeof providers.$inferInsert;
