import { relations } from 'drizzle-orm';
import { casinoLogs } from './casino-logs';
import { users } from './users';

export const casinoLogsRelations = relations(casinoLogs, (helpers) => ({ users: helpers.one(users, { relationName: 'casino_logsTousers', fields: [ casinoLogs.member_account ], references: [ users.id ] }) }));