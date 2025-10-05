import { relations } from 'drizzle-orm';
import { vipSpinRewards } from './vip-spin-rewards';
import { users } from './users';

export const vipSpinRewardsRelations = relations(vipSpinRewards, (helpers) => ({
    users: helpers.one(users, {
        relationName: 'usersTovip_spin_rewards',
        fields: [vipSpinRewards.user_id],
        references: [users.id]
    })
}));
