import { relations } from 'drizzle-orm';
import { vipLevels } from './vipLevels';
import { vipTiers } from './vip-tiers';

export const vipLevelsRelations = relations(vipLevels, (helpers) => ({
    vip_tiers: helpers.one(vipTiers, {
        relationName: 'vip_levelsTovip_tiers',
        fields: [vipLevels.parent_id],
        references: [vipTiers.id]
    })
}));
