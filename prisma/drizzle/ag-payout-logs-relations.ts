import { relations } from 'drizzle-orm';
import { agPayoutLogs } from './ag-payout-logs';
import { users } from './users';
import { withdraws } from './withdraws';

export const agPayoutLogsRelations = relations(agPayoutLogs, (helpers) => ({ users: helpers.one(users, { relationName: 'ag_payout_logsTousers', fields: [ agPayoutLogs.user_id ], references: [ users.id ] }), withdraws: helpers.one(withdraws, { relationName: 'ag_payout_logsTowithdraws', fields: [ agPayoutLogs.withdraw_id ], references: [ withdraws.id ] }) }));