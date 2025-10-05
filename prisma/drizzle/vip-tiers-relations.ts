import { relations } from 'drizzle-orm';
import { vipTiers } from './vip-tiers';
import { vipLevels } from './vipLevels';
import { vipSpinPrizes } from './vip-spinPrizes';

export const vipTiersRelations = relations(vipTiers, (helpers) => ({
    vip_levels: helpers.many(vipLevels, { relationName: 'vip_levelsTovip_tiers' }),
    vip_spin_prizes: helpers.many(vipSpinPrizes, { relationName: 'vip_spin_prizesTovip_tiers' })
}));
