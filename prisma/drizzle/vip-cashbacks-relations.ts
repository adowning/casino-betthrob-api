import { relations } from 'drizzle-orm';
import { vipCashbacks } from './vip-cashbacks';
import { users } from './users';

export const vipCashbacksRelations = relations(vipCashbacks, (helpers) => ({ users: helpers.one(users, { relationName: 'usersTovip_cashbacks', fields: [ vipCashbacks.user_id ], references: [ users.id ] }) }));