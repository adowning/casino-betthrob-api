import { relations } from 'drizzle-orm';
import { nowpayDepositLogs } from './nowpay-deposit-logs';
import { deposits } from './deposits';
import { users } from './users';

export const nowpayDepositLogsRelations = relations(nowpayDepositLogs, (helpers) => ({ deposits: helpers.one(deposits, { relationName: 'depositsTonowpay_deposit_logs', fields: [ nowpayDepositLogs.deposit_id ], references: [ deposits.id ] }), users: helpers.one(users, { relationName: 'nowpay_deposit_logsTousers', fields: [ nowpayDepositLogs.user_id ], references: [ users.id ] }) }));