import { relations } from 'drizzle-orm';
import { gsPayDepositLogs } from './gs-pay-deposit-logs';
import { deposits } from './deposits';
import { users } from './users';

export const gsPayDepositLogsRelations = relations(gsPayDepositLogs, (helpers) => ({ deposits: helpers.one(deposits, { relationName: 'depositsTogs_pay_deposit_logs', fields: [ gsPayDepositLogs.deposit_id ], references: [ deposits.id ] }), users: helpers.one(users, { relationName: 'gs_pay_deposit_logsTousers', fields: [ gsPayDepositLogs.user_id ], references: [ users.id ] }) }));