import { relations } from 'drizzle-orm';
import { agPayinLogs } from './ag-payin-logs';
import { deposits } from './deposits';
import { users } from './users';

export const agPayinLogsRelations = relations(agPayinLogs, (helpers) => ({ deposits: helpers.one(deposits, { relationName: 'ag_payin_logsTodeposits', fields: [ agPayinLogs.deposit_id ], references: [ deposits.id ] }), users: helpers.one(users, { relationName: 'ag_payin_logsTousers', fields: [ agPayinLogs.user_id ], references: [ users.id ] }) }));