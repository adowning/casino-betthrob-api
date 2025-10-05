import { relations } from 'drizzle-orm';
import { authLogs } from './auth-logs';
import { users } from './users';

export const authLogsRelations = relations(authLogs, (helpers) => ({ users: helpers.one(users, { relationName: 'auth_logsTousers', fields: [ authLogs.user_id ], references: [ users.id ] }) }));