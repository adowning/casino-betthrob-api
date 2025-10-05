import { relations } from 'drizzle-orm';
import { transactions } from './transactions';
import { users } from './users';

export const transactionsRelations = relations(transactions, (helpers) => ({ users: helpers.one(users, { relationName: 'transactionsTousers', fields: [ transactions.user_id ], references: [ users.id ] }) }));