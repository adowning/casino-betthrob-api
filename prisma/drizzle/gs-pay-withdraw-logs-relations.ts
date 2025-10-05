import { relations } from 'drizzle-orm';
import { gsPayWithdrawLogs } from './gs-pay-withdraw-logs';
import { users } from './users';

export const gsPayWithdrawLogsRelations = relations(gsPayWithdrawLogs, (helpers) => ({ users: helpers.one(users, { relationName: 'gs_pay_withdraw_logsTousers', fields: [ gsPayWithdrawLogs.user_id ], references: [ users.id ] }) }));