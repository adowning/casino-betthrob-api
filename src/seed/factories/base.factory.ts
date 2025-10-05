import { definecurrenciesFactory } from '../../__generated__/fabbrica';
import { definesettingsFactory } from '../../__generated__/fabbrica';
import { definevip_tiersFactory } from '../../__generated__/fabbrica';
import { definevip_levelsFactory } from '../../__generated__/fabbrica';
import { definebonusesFactory } from '../../__generated__/fabbrica';
import { Prisma } from '../../prisma';
import { SEEDING_CONFIG, CURRENCY_MAPPING } from '../config/constants';
import { RandomData } from '../utils/random-data';

/**
 * Base factory definitions for core models
 * These are the foundation models that other models depend on
 */

export const currenciesFactory = definecurrenciesFactory({
    defaultData: () => ({
        code: RandomData.generateCurrency(),
        name: 'US Dollar', // Will be overridden by specific currency data
        symbol: '$',
        created_at: new Date(),
        updated_at: new Date()
    })
});

export const settingsFactory = definesettingsFactory({
    defaultData: () => ({
        name: 'default_settings',
        referral_code_count: 20,
        referral_commission_rate: 0.25,
        vip_level: SEEDING_CONFIG.VIP_LEVELS,
        commission: {
            master: 30,
            affiliate: 20,
            subAffiliate: 10
        },
        rates: {
            USD: 1,
            EUR: 0.85,
            GBP: 0.73
        },
        created_at: new Date(),
        updated_at: new Date()
    })
});

export const vipTiersFactory = definevip_tiersFactory({
    defaultData: (ctx) => {
        const tierIndex = ctx.seq - 1;
        const vipLevels = SEEDING_CONFIG.VIP_LEVELS;

        if (tierIndex >= vipLevels.length) {
            throw new Error(`VIP tier sequence ${ctx.seq} exceeds available levels`);
        }

        const level = vipLevels[tierIndex];

        return {
            tiers_name: level.name,
            icon: `vip_${level.name.toLowerCase()}.png`,
            order: tierIndex,
            level_up_bonus: level.levelUpBonus,
            weekly_cashback: tierIndex >= 2, // Gold and above get weekly cashback
            weekly_cashback_min: tierIndex >= 2 ? 100 : 0,
            weekly_cashback_percent: tierIndex >= 2 ? 5 + tierIndex * 2 : 0,
            monthly_cashback: tierIndex >= 3, // Platinum and above get monthly cashback
            monthly_cashback_min: tierIndex >= 3 ? 500 : 0,
            monthly_cashback_percent: tierIndex >= 3 ? 3 + tierIndex * 1.5 : 0,
            no_fee_withdrawal: tierIndex >= 4, // Diamond only
            created_at: new Date(),
            updated_at: new Date()
        };
    }
});

export const vipLevelsFactory = definevip_levelsFactory({
    defaultData: async (ctx: any) => {
        const tierIndex = ctx.seq - 1;
        const vipLevels = SEEDING_CONFIG.VIP_LEVELS;

        if (tierIndex >= vipLevels.length) {
            throw new Error(`VIP level sequence ${ctx.seq} exceeds available levels`);
        }

        const level = vipLevels[tierIndex];

        return {
            level_name: level.name,
            xp: level.xp,
            created_at: new Date(),
            updated_at: new Date(),
            // vip_tiers relationship will be set by the seeding orchestrator
            vip_tiers: {
                connect: {
                    id: ctx.vipTier?.id || tierIndex + 1 // Use context or default to tierIndex + 1
                }
            }
        };
    }
});

export const bonusesFactory = definebonusesFactory({
    defaultData: (ctx) => {
        const bonusIndex = ctx.seq - 1;
        const bonusCampaigns = SEEDING_CONFIG.BONUS_CAMPAIGNS;

        if (bonusIndex >= bonusCampaigns.length) {
            throw new Error(`Bonus campaign sequence ${ctx.seq} exceeds available campaigns`);
        }

        const campaign = bonusCampaigns[bonusIndex];

        return {
            name: campaign.name,
            description: `${campaign.name} - Get ${campaign.percent}% bonus on your deposits`,
            option: campaign.option,
            percent: campaign.percent,
            multiply: campaign.multiply,
            bonus_cap: campaign.option === 'welcome' ? 500 : 1000,
            min_bet: campaign.minBet,
            max_bet: campaign.maxBet,
            slot: campaign.slot,
            casino: campaign.casino,
            status: true,
            auto_calc: campaign.autoCalc,
            expire_date: new Date(Date.now() + campaign.expireDate * 24 * 60 * 60 * 1000),
            is_expired: false,
            banner: `${campaign.name.toLowerCase().replace(/\s+/g, '_')}_banner.jpg`,
            particular_data: {},
            created_at: new Date(),
            updated_at: new Date()
        };
    }
});

/**
 * Factory for creating specific currencies with proper mapping
 */
export const createCurrencyFactories = {
    USD: definecurrenciesFactory({
        defaultData: () => ({
            code: 'USD',
            name: 'US Dollar',
            symbol: '$',
            created_at: new Date(),
            updated_at: new Date()
        })
    }),

    EUR: definecurrenciesFactory({
        defaultData: () => ({
            code: 'EUR',
            name: 'Euro',
            symbol: '€',
            created_at: new Date(),
            updated_at: new Date()
        })
    }),

    GBP: definecurrenciesFactory({
        defaultData: () => ({
            code: 'GBP',
            name: 'British Pound',
            symbol: '£',
            created_at: new Date(),
            updated_at: new Date()
        })
    }),

    BRL: definecurrenciesFactory({
        defaultData: () => ({
            code: 'BRL',
            name: 'Brazilian Real',
            symbol: 'R$',
            created_at: new Date(),
            updated_at: new Date()
        })
    })
};

/**
 * Helper function to get AG currency mapping
 */
export function getAGCurrencyMapping(currencyCode: string): string {
    return CURRENCY_MAPPING[currencyCode as keyof typeof CURRENCY_MAPPING] || 'US_USD';
}

/**
 * Helper function to create currency with AG mapping
 */
export async function createCurrencyWithAGMapping(currencyCode: string) {
    const currencyFactory = createCurrencyFactories[currencyCode as keyof typeof createCurrencyFactories];

    if (!currencyFactory) {
        throw new Error(`No factory defined for currency: ${currencyCode}`);
    }

    return await currencyFactory.create();
}
