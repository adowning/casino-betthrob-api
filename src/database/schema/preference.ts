import { pgTable, uuid, varchar, boolean, timestamp, index } from 'drizzle-orm/pg-core';
 import { users } from './user';

// Preference table definition
export const preferences = pgTable(
    'preferences',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // User relationship
        userId: uuid('user_id')
            .notNull()
            .references(() => users.id),

        // Language and theme preferences
        language: varchar('language', { length: 10 }).default('en').notNull(),
        theme: varchar('theme', { length: 50 }).default('dark').notNull(),

        // Privacy settings
        hideUsername: boolean('hide_username').default(true).notNull(),

        // Alert preferences
        maxBetAlert: boolean('max_bet_alert').default(true).notNull(),

        // Email notification preferences
        depositEmailNotify: boolean('deposit_email_notify').default(true).notNull(),
        withdrawEmailNotify: boolean('withdraw_email_notify').default(true).notNull(),
        marketingEmailNotify: boolean('marketing_email_notify').default(true).notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Index matching mongoose index for user lookups
        userIdIndex: index('preferences_user_id_index').on(table.userId),

        // Additional useful indexes
        languageIndex: index('preferences_language_index').on(table.language),
        themeIndex: index('preferences_theme_index').on(table.theme),
        hideUsernameIndex: index('preferences_hide_username_index').on(table.hideUsername),
        maxBetAlertIndex: index('preferences_max_bet_alert_index').on(table.maxBetAlert)
    })
);

// Type definitions
export type Preference = typeof preferences.$inferSelect;
export type NewPreference = typeof preferences.$inferInsert;
