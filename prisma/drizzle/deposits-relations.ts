import { relations } from 'drizzle-orm';
import { deposits } from './deposits';
import { agPayinLogs } from './ag-payin-logs';
import { balances } from './balances';
import { currencies } from './currencies';
import { users } from './users';
import { gsPayDepositLogs } from './gs-pay-deposit-logs';
import { nowpayDepositLogs } from './nowpay-deposit-logs';

export const depositsRelations = relations(deposits, (helpers) => ({ ag_payin_logs: helpers.many(agPayinLogs, { relationName: 'ag_payin_logsTodeposits' }), balances: helpers.one(balances, { relationName: 'balancesTodeposits', fields: [ deposits.balance_id ], references: [ balances.id ] }), currencies: helpers.one(currencies, { relationName: 'currenciesTodeposits', fields: [ deposits.currency_id ], references: [ currencies.id ] }), users: helpers.one(users, { relationName: 'depositsTousers', fields: [ deposits.user_id ], references: [ users.id ] }), gs_pay_deposit_logs: helpers.many(gsPayDepositLogs, { relationName: 'depositsTogs_pay_deposit_logs' }), nowpay_deposit_logs: helpers.many(nowpayDepositLogs, { relationName: 'depositsTonowpay_deposit_logs' }) }));