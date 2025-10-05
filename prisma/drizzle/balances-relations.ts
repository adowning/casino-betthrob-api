import { relations } from 'drizzle-orm';
import { balances } from './balances';
import { currencies } from './currencies';
import { users } from './users';
import { deposits } from './deposits';

export const balancesRelations = relations(balances, (helpers) => ({ currencies: helpers.one(currencies, { relationName: 'balancesTocurrencies', fields: [ balances.currency_id ], references: [ currencies.id ] }), users: helpers.one(users, { relationName: 'balancesTousers', fields: [ balances.user_id ], references: [ users.id ] }), deposits: helpers.many(deposits, { relationName: 'balancesTodeposits' }) }));