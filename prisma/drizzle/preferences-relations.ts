import { relations } from 'drizzle-orm';
import { preferences } from './preferences';
import { users } from './users';

export const preferencesRelations = relations(preferences, (helpers) => ({ users: helpers.one(users, { relationName: 'preferencesTousers', fields: [ preferences.user_id ], references: [ users.id ] }) }));