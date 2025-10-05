import { relations } from 'drizzle-orm';
import { kycs } from './kycs';
import { users } from './users';

export const kycsRelations = relations(kycs, (helpers) => ({ users: helpers.one(users, { relationName: 'kycsTousers', fields: [ kycs.user_id ], references: [ users.id ] }) }));