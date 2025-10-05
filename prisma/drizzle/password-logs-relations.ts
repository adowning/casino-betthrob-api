import { relations } from 'drizzle-orm';
import { passwordLogs } from './password-logs';
import { users } from './users';

export const passwordLogsRelations = relations(passwordLogs, (helpers) => ({ users_password_logs_actor_idTousers: helpers.one(users, { relationName: 'password_logs_actor_idTousers', fields: [ passwordLogs.actor_id ], references: [ users.id ] }), users_password_logs_user_idTousers: helpers.one(users, { relationName: 'password_logs_user_idTousers', fields: [ passwordLogs.user_id ], references: [ users.id ] }) }));