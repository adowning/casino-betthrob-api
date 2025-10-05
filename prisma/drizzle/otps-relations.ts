import { relations } from 'drizzle-orm';
import { otps } from './otps';
import { users } from './users';

export const otpsRelations = relations(otps, (helpers) => ({ users: helpers.one(users, { relationName: 'otpsTousers', fields: [ otps.user_id ], references: [ users.id ] }) }));