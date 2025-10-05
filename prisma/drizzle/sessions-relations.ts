import { relations } from 'drizzle-orm';
import { sessions } from './sessions';
import { users } from './users';

export const sessionsRelations = relations(sessions, (helpers) => ({ users: helpers.one(users, { relationName: 'sessionsTousers', fields: [ sessions.user_id ], references: [ users.id ] }) }));