import { createRouter } from '../../../app.v2';
import { generateRoutes as generateBonusRoutes } from './bonus.router';
import { generateRoutes as generateReferrralCodeRoutes } from './referral-code.router';
import { generateRoutes as generateRewardRoutes } from './reward.router';
import { generateRoutes as generateVipBonusRoutes } from './vip-bonus.router';
import { generateRoutes as generateVipLevelRoutes } from './vip-level.router';
import { generateRoutes as generateVipSpinPrizeRoutes } from './vip-spin-prize.router';
import { generateRoutes as generateVipSpinRoutes } from './vip-spin.router';
import { generateRoutes as generateVipTierRoutes } from './vip-tier.router';

const _vip = createRouter();
export const vip = _vip.basePath('/vip');
// generateRoutes
export const routes = [
    ...generateBonusRoutes(vip),
    ...generateReferrralCodeRoutes(vip),
    ...generateRewardRoutes(vip),
    ...generateVipBonusRoutes(vip),
    ...generateVipLevelRoutes(vip),
    ...generateVipSpinPrizeRoutes(vip),
    ...generateVipSpinRoutes(vip),
    ...generateVipTierRoutes(vip)
    //     ...referralCode.routes,
    //     ...reward.routes,
    //     ...vipBonus.routes,
    //     ...vipLevel.routes,
    //     ...vipSpinPrize.routes,
    //     ...vipSpin.routes,
    //     ...vipTier.routes
];
// routes.forEach((generator) => vip.routes.push(generator(vip)));
