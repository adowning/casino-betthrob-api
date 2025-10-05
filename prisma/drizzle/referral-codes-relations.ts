import { relations } from 'drizzle-orm';
import { referralCodes } from './referral-codes';
import { users } from './users';

export const referralCodesRelations = relations(referralCodes, (helpers) => ({
    users: helpers.one(users, {
        relationName: 'referral_codesTousers',
        fields: [referralCodes.user_id],
        references: [users.id]
    })
}));
