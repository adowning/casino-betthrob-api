import { relations } from 'drizzle-orm';
import { withdraws } from './withdraws';
import { agPayoutLogs } from './ag-payout-logs';
import { currencies } from './currencies';
import { users } from './users';

export const withdrawsRelations = relations(withdraws, (helpers) => ({ ag_payout_logs: helpers.many(agPayoutLogs, { relationName: 'ag_payout_logsTowithdraws' }), currencies: helpers.one(currencies, { relationName: 'currenciesTowithdraws', fields: [ withdraws.currency_id ], references: [ currencies.id ] }), users: helpers.one(users, { relationName: 'usersTowithdraws', fields: [ withdraws.user_id ], references: [ users.id ] }) }));