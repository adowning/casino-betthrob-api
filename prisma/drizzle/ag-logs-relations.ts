import { relations } from 'drizzle-orm';
import { agLogs } from './ag-logs';
import { users } from './users';

export const agLogsRelations = relations(agLogs, (helpers) => ({ users: helpers.one(users, { relationName: 'ag_logsTousers', fields: [ agLogs.player_unique_id ], references: [ users.id ] }) }));