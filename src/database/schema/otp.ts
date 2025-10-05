import { pgTable, uuid, varchar, text, boolean, timestamp, index } from 'drizzle-orm/pg-core';
import { users } from './user';

// OTP table definition
export const otps = pgTable(
    'otps',
    {
        id: uuid('id').primaryKey().defaultRandom(),

        // Foreign key to users table (optional for cases where OTP is sent before user creation)
        userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }),

        // OTP details
        code: varchar('code', { length: 50 }).notNull(),
        type: varchar('type', { length: 100 }).notNull(),
        data: text('data').notNull(),

        // Status flags
        isExpired: boolean('is_expired').default(false).notNull(),

        // Expiration time
        expireTime: timestamp('expire_time').notNull(),

        // Timestamps
        createdAt: timestamp('created_at').defaultNow().notNull(),
        updatedAt: timestamp('updated_at').defaultNow().notNull()
    },
    (table) => ({
        // Compound index matching mongoose index
        otpIndex: index('otps_user_code_type_index').on(
            table.userId,
            table.code,
            table.type,
            table.expireTime,
            table.isExpired
        ),

        // Additional useful indexes
        userIdIndex: index('otps_user_id_index').on(table.userId),
        codeIndex: index('otps_code_index').on(table.code),
        typeIndex: index('otps_type_index').on(table.type),
        expireTimeIndex: index('otps_expire_time_index').on(table.expireTime),
        isExpiredIndex: index('otps_is_expired_index').on(table.isExpired)
    })
);

// Type definitions
export type Otp = typeof otps.$inferSelect;
export type NewOtp = typeof otps.$inferInsert;
