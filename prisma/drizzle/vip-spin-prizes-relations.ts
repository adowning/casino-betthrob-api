import { relations } from 'drizzle-orm';
import { vipSpinPrizes } from './vip-spinPrizes';
import { vipTiers } from './vip-tiers';

export const vipSpinPrizesRelations = relations(vipSpinPrizes, (helpers) => ({
    vip_tiers: helpers.one(vipTiers, {
        relationName: 'vip_spin_prizesTovip_tiers',
        fields: [vipSpinPrizes.tiers_id],
        references: [vipTiers.id]
    })
}));
