import { relations } from 'drizzle-orm';
import { currencies } from './currencies';
import { balances } from './balances';
import { deposits } from './deposits';
import { users } from './users';
import { withdraws } from './withdraws';

export const currenciesRelations = relations(currencies, (helpers) => ({ balances: helpers.many(balances, { relationName: 'balancesTocurrencies' }), deposits: helpers.many(deposits, { relationName: 'currenciesTodeposits' }), users: helpers.many(users, { relationName: 'currenciesTousers' }), withdraws: helpers.many(withdraws, { relationName: 'currenciesTowithdraws' }) }));