import { relations } from 'drizzle-orm';
import { vipLevelUpBonuses } from './vipLevel-up-bonuses';
import { users } from './users';

export const vipLevelUpBonusesRelations = relations(vipLevelUpBonuses, (helpers) => ({
    users: helpers.one(users, {
        relationName: 'usersTovip_level_up_bonuses',
        fields: [vipLevelUpBonuses.user_id],
        references: [users.id]
    })
}));
