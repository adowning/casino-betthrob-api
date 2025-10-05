import { defineplayer_bonusesFactory } from '../../__generated__/fabbrica';
import { PrismaClient } from '../prisma';
import { SEEDING_CONFIG } from './config/constants';
import { DateUtils } from './utils/date-utils';
import { RTPUtils } from './utils/rtp-utils';
import { RandomData } from './utils/random-data';
import { BettingSimulationEngine } from './factories/betting-simulation.factory';

// Import all factories
import {
    currenciesFactory,
    settingsFactory,
    vipTiersFactory,
    vipLevelsFactory,
    bonusesFactory,
    createCurrencyFactories
} from './factories/base.factory';

import {
    usersFactory,
    affiliatesFactory,
    balancesFactory,
    preferencesFactory,
    createUserWithAffiliate,
    createCompleteUserSetup
} from './factories/user.factory';

import {
    gamesFactory,
    sportsFactory,
    providersFactory,
    agGamesFactory,
    agCategoriesFactory,
    createAGGamingContent,
    createGamesWithAGMapping
} from './factories/gaming.factory';

import {
    depositsFactory,
    withdrawsFactory,
    transactionsFactory,
    agPayinLogsFactory,
    agPayoutLogsFactory,
    createCompleteDepositFlow,
    createCompleteWithdrawalFlow,
    createTransactionWithType
} from './factories/financial.factory';

/**
 * Main seeding orchestrator
 * Coordinates all seeding operations with proper dependency order
 */
export class SeedingOrchestrator {
    private prisma: PrismaClient;
    private bettingEngine: BettingSimulationEngine;

    // Storage for created entities for relationship management
    private createdEntities = {
        currencies: [] as any[],
        settings: [] as any[],
        vipTiers: [] as any[],
        vipLevels: [] as any[],
        bonuses: [] as any[],
        affiliates: [] as any[],
        users: [] as any[],
        balances: [] as any[],
        preferences: [] as any[],
        games: [] as any[],
        agCategories: [] as any[],
        agGames: [] as any[],
        deposits: [] as any[],
        withdrawals: [] as any[],
        transactions: [] as any[],
        agPayinLogs: [] as any[],
        agPayoutLogs: [] as any[],
        playerBonuses: [] as any[],
        vipLevelUpBonuses: [] as any[]
    };

    constructor() {
        this.prisma = new PrismaClient();
        this.bettingEngine = new BettingSimulationEngine();
    }

    /**
     * Main seeding execution method
     */
    async execute(): Promise<void> {
        console.log('🚀 Starting comprehensive database seeding...');

        try {
            // Execute seeding phases in dependency order
            await this.seedBaseInfrastructure();
            await this.seedGamingContent();
            await this.seedAffiliateStructure();
            await this.seedUsersAndBalances();
            await this.seedBonusesAndVIP();
            await this.seedHistoricalActivity();

            console.log('✅ Database seeding completed successfully!');
            await this.printSeedingSummary();
        } catch (error) {
            console.error('❌ Seeding failed:', error);
            throw error;
        } finally {
            await this.prisma.$disconnect();
        }
    }

    /**
     * Phase 1: Seed base infrastructure (currencies, settings, VIP tiers)
     */
    private async seedBaseInfrastructure(): Promise<void> {
        console.log('📊 Seeding base infrastructure...');

        // Create currencies
        const usdCurrency = await createCurrencyFactories.USD.create();
        const eurCurrency = await createCurrencyFactories.EUR.create();
        const gbpCurrency = await createCurrencyFactories.GBP.create();
        const brlCurrency = await createCurrencyFactories.BRL.create();

        this.createdEntities.currencies = [usdCurrency, eurCurrency, gbpCurrency, brlCurrency];

        // Create settings
        const settings = await settingsFactory.create();
        this.createdEntities.settings = [settings];

        // Create VIP tiers and levels
        for (let i = 0; i < SEEDING_CONFIG.VIP_LEVELS.length; i++) {
            const vipTier = await vipTiersFactory.create();
            this.createdEntities.vipTiers.push(vipTier);

            const vipLevel = await vipLevelsFactory.create();
            this.createdEntities.vipLevels.push(vipLevel);
        }

        // Create bonus campaigns
        for (let i = 0; i < SEEDING_CONFIG.BONUS_CAMPAIGNS.length; i++) {
            const bonus = await bonusesFactory.create();
            this.createdEntities.bonuses.push(bonus);
        }

        console.log(
            `✅ Created ${this.createdEntities.currencies.length} currencies, ${this.createdEntities.settings.length} settings, ${this.createdEntities.vipTiers.length} VIP tiers, ${this.createdEntities.bonuses.length} bonuses`
        );
    }

    /**
     * Phase 2: Seed gaming content (games, providers, categories)
     */
    private async seedGamingContent(): Promise<void> {
        console.log('🎮 Seeding gaming content...');

        // Create games
        for (let i = 0; i < 20; i++) {
            const game = await gamesFactory.create();
            this.createdEntities.games.push(game);
        }

        // Create sports
        for (let i = 0; i < 10; i++) {
            const sport = await sportsFactory.create();
            this.createdEntities.games.push(sport); // Sports are also games
        }

        // Create providers
        for (let i = 0; i < 8; i++) {
            await providersFactory.create();
        }

        // Create AG gaming content
        const agContent = await createAGGamingContent();
        this.createdEntities.agCategories = agContent.categories;
        this.createdEntities.agGames = agContent.games;

        console.log(
            `✅ Created ${this.createdEntities.games.length} games, ${this.createdEntities.agCategories.length} AG categories, ${this.createdEntities.agGames.length} AG games`
        );
    }

    /**
     * Phase 3: Seed affiliate structure (3 affiliates with hierarchical relationships)
     */
    private async seedAffiliateStructure(): Promise<void> {
        console.log('👥 Seeding affiliate structure...');

        // Create master affiliate
        const masterAffiliate = await affiliatesFactory.create({
            username: 'master_affiliate',
            first_name: 'Master',
            last_name: 'Affiliate',
            email: 'master@affiliate.com',
            referral_code: 'MASTER001',
            // parent_id: null,
            path: [],
            status: 'active',
            role: 'affiliate',
            password: 'MasterAffiliate123!'
        });

        this.createdEntities.affiliates.push(masterAffiliate);

        // Create sub-affiliates
        for (let i = 1; i <= 2; i++) {
            const subAffiliate = await affiliatesFactory.create({
                username: `sub_affiliate_${i}`,
                first_name: `Sub${i}`,
                last_name: 'Affiliate',
                email: `sub${i}@affiliate.com`,
                referral_code: `SUB${String(i).padStart(3, '0')}`,
                // parent_id: masterAffiliate.id,
                path: [masterAffiliate.id],
                status: 'active',
                role: 'affiliate',
                password: `SubAffiliate${i}123!`
            });

            this.createdEntities.affiliates.push(subAffiliate);
        }

        console.log(`✅ Created ${this.createdEntities.affiliates.length} affiliates`);
    }

    /**
     * Phase 4: Seed users and balances with affiliate relationships
     */
    private async seedUsersAndBalances(): Promise<void> {
        console.log('👤 Seeding users and balances...');

        // Distribute users among affiliates
        const usersPerAffiliate = Math.floor(SEEDING_CONFIG.TOTAL_USERS / SEEDING_CONFIG.AFFILIATES_COUNT);

        for (let affiliateIndex = 0; affiliateIndex < this.createdEntities.affiliates.length; affiliateIndex++) {
            const affiliate = this.createdEntities.affiliates[affiliateIndex];

            for (let userIndex = 0; userIndex < usersPerAffiliate; userIndex++) {
                // Create user with affiliate relationship
                const user = await createUserWithAffiliate(affiliate.id);

                // Create balance for user
                const balance = await balancesFactory.create({
                    users: { connect: { id: user.id } },
                    currencies: { connect: { id: this.createdEntities.currencies[0].id } }, // USD
                    amount:
                        SEEDING_CONFIG.INITIAL_BALANCE_RANGE.min +
                        Math.random() *
                            (SEEDING_CONFIG.INITIAL_BALANCE_RANGE.max - SEEDING_CONFIG.INITIAL_BALANCE_RANGE.min),
                    pending: 0,
                    bonus: 0,
                    withdrawable: 0,
                    turnover: 0
                });

                // Create preferences for user
                const preferences = await preferencesFactory.create({
                    users: { connect: { id: user.id } },
                    language: 'en',
                    theme: 'dark',
                    hide_username: true,
                    max_bet_alert: true,
                    deposit_email_notify: true,
                    withdraw_email_notify: true,
                    marketing_email_notify: Math.random() > 0.5
                });

                this.createdEntities.users.push(user);
                this.createdEntities.balances.push(balance);
                this.createdEntities.preferences.push(preferences);
            }
        }

        console.log(
            `✅ Created ${this.createdEntities.users.length} users, ${this.createdEntities.balances.length} balances, ${this.createdEntities.preferences.length} preferences`
        );
    }

    /**
     * Phase 5: Seed bonuses and VIP systems
     */
    private async seedBonusesAndVIP(): Promise<void> {
        console.log('🎁 Seeding bonuses and VIP systems...');

        // Assign bonuses to users
        for (const user of this.createdEntities.users) {
            // Assign welcome bonus to new users
            const welcomeBonus = this.createdEntities.bonuses.find((b) => b.option === 'welcome');
            if (welcomeBonus) {
                const playerBonus = await defineplayer_bonusesFactory().create({
                    users: { connect: { id: user.id } },
                    bonus_id: welcomeBonus.id,
                    amount: 0,
                    process_amount: 0,
                    goal_amount: 1000, // 10x wagering requirement
                    bets_ids: [],
                    status: 'pending'
                });

                this.createdEntities.playerBonuses.push(playerBonus);
            }
        }

        console.log(`✅ Created ${this.createdEntities.playerBonuses.length} player bonuses`);
    }

    /**
     * Phase 6: Seed historical activity (deposits, withdrawals, betting)
     */
    private async seedHistoricalActivity(): Promise<void> {
        console.log('📈 Seeding historical activity...');

        for (const user of this.createdEntities.users) {
            await this.seedUserHistoricalActivity(user);
        }

        console.log(`✅ Created historical activity for ${this.createdEntities.users.length} users`);
    }

    /**
     * Seed historical activity for a specific user
     */
    private async seedUserHistoricalActivity(user: any): Promise<void> {
        const userBalance = this.createdEntities.balances.find((b) => b.user_id === user.id);
        if (!userBalance) return;

        let currentBalance = userBalance.amount;
        const startDate = SEEDING_CONFIG.START_DATE;
        const endDate = SEEDING_CONFIG.END_DATE;

        // Generate deposit dates for the user
        const depositDates = DateUtils.generateFinancialEventDates(
            startDate,
            endDate,
            SEEDING_CONFIG.DEPOSIT_FREQUENCY_PER_MONTH
        );

        for (const depositDate of depositDates) {
            // Create deposit
            const depositAmount = RandomData.generateDepositAmount();
            const { deposit, agPayinLog } = await createCompleteDepositFlow(
                user.id,
                this.createdEntities.currencies[0].id,
                userBalance.id
            );

            // Update balance
            currentBalance += depositAmount;

            this.createdEntities.deposits.push(deposit);
            this.createdEntities.agPayinLogs.push(agPayinLog);

            // Simulate gaming activity after deposit
            await this.simulatePostDepositActivity(user, depositDate, depositAmount);
        }

        // Generate withdrawal dates
        const withdrawalDates = DateUtils.generateFinancialEventDates(
            startDate,
            endDate,
            SEEDING_CONFIG.WITHDRAWAL_FREQUENCY_PER_MONTH
        );

        for (const withdrawalDate of withdrawalDates) {
            if (currentBalance > 100) {
                // Only withdraw if sufficient balance
                const withdrawalAmount = Math.min(
                    RandomData.generateWithdrawalAmount(currentBalance),
                    currentBalance * 0.8 // Max 80% of balance
                );

                const { withdrawal, agPayoutLog } = await createCompleteWithdrawalFlow(
                    user.id,
                    this.createdEntities.currencies[0].id,
                    withdrawalAmount
                );

                currentBalance -= withdrawalAmount;

                this.createdEntities.withdrawals.push(withdrawal);
                this.createdEntities.agPayoutLogs.push(agPayoutLog);
            }
        }
    }

    /**
     * Simulate user activity after making a deposit
     */
    private async simulatePostDepositActivity(user: any, depositDate: Date, depositAmount: number): Promise<void> {
        let currentBalance = depositAmount;
        let sessionDate = new Date(depositDate);

        // Simulate betting until balance is low, then stop
        while (currentBalance > 50 && sessionDate <= SEEDING_CONFIG.END_DATE) {
            // Generate gaming session
            const sessionDuration = RandomData.generateSessionDuration();
            const session = await this.bettingEngine.simulateGamingSession(
                user.id,
                this.createdEntities.games[0]?.id || 'default-game',
                this.createdEntities.games,
                sessionDate,
                sessionDuration
            );

            // Update balance based on session results
            currentBalance += session.netResult;

            // Create transactions for the session
            for (const bet of session.bets) {
                if (bet.type === 'bet') {
                    await createTransactionWithType.bet.create({
                        users: { connect: { id: user.id } },
                        related_id: bet.transactionId,
                        tnx_id: bet.transactionId,
                        amount: -bet.amount,
                        before_amount: currentBalance + bet.amount,
                        after_amount: currentBalance,
                        currency_name: user.currency,
                        type: 'bet',
                        type_description: 'Casino bet',
                        game_name: 'Sample Game',
                        game_id: bet.gameCode,
                        category: 'casino',
                        provider: 'ag-casino'
                    });
                } else if (bet.type === 'win') {
                    await createTransactionWithType.win.create({
                        users: { connect: { id: user.id } },
                        related_id: bet.transactionId,
                        tnx_id: bet.transactionId,
                        amount: bet.winAmount || 0,
                        before_amount: currentBalance - (bet.winAmount || 0),
                        after_amount: currentBalance,
                        currency_name: user.currency,
                        type: 'win',
                        type_description: 'Casino winnings',
                        game_name: 'Sample Game',
                        game_id: bet.gameCode,
                        category: 'casino',
                        provider: 'ag-casino'
                    });
                }
            }

            // Move to next session (1-3 days later)
            sessionDate = DateUtils.addDays(sessionDate, 1 + Math.random() * 2);
        }
    }

    /**
     * Print seeding summary
     */
    private async printSeedingSummary(): Promise<void> {
        console.log('\n📊 Seeding Summary:');
        console.log(`   Currencies: ${this.createdEntities.currencies.length}`);
        console.log(`   Settings: ${this.createdEntities.settings.length}`);
        console.log(`   VIP Tiers: ${this.createdEntities.vipTiers.length}`);
        console.log(`   Bonuses: ${this.createdEntities.bonuses.length}`);
        console.log(`   Affiliates: ${this.createdEntities.affiliates.length}`);
        console.log(`   Users: ${this.createdEntities.users.length}`);
        console.log(`   Balances: ${this.createdEntities.balances.length}`);
        console.log(`   Games: ${this.createdEntities.games.length}`);
        console.log(`   AG Categories: ${this.createdEntities.agCategories.length}`);
        console.log(`   AG Games: ${this.createdEntities.agGames.length}`);
        console.log(`   Deposits: ${this.createdEntities.deposits.length}`);
        console.log(`   Withdrawals: ${this.createdEntities.withdrawals.length}`);
        console.log(`   Transactions: ${this.createdEntities.transactions.length}`);
        console.log(`   Player Bonuses: ${this.createdEntities.playerBonuses.length}`);

        // Calculate total financial volume
        const totalDeposits = this.createdEntities.deposits.reduce((sum, d) => sum + Number(d.amount), 0);
        const totalWithdrawals = this.createdEntities.withdrawals.reduce((sum, w) => sum + Number(w.amount), 0);

        console.log(`\n💰 Financial Summary:`);
        console.log(`   Total Deposits: $${totalDeposits.toFixed(2)}`);
        console.log(`   Total Withdrawals: $${totalWithdrawals.toFixed(2)}`);
        console.log(`   Net Revenue: $${(totalDeposits - totalWithdrawals).toFixed(2)}`);
    }

    /**
     * Cleanup method for failed seeding attempts
     */
    async cleanup(): Promise<void> {
        console.log('🧹 Cleaning up seeded data...');

        // Delete in reverse dependency order
        await this.prisma.ag_payout_logs.deleteMany({});
        await this.prisma.ag_payin_logs.deleteMany({});
        await this.prisma.withdraws.deleteMany({});
        await this.prisma.deposits.deleteMany({});
        await this.prisma.vip_level_up_bonuses.deleteMany({});
        await this.prisma.player_bonuses.deleteMany({});
        await this.prisma.casino_logs.deleteMany({});
        await this.prisma.ag_logs.deleteMany({});
        await this.prisma.transactions.deleteMany({});
        await this.prisma.preferences.deleteMany({});
        await this.prisma.balances.deleteMany({});
        await this.prisma.users.deleteMany({});
        await this.prisma.affiliates.deleteMany({});
        await this.prisma.ag_games.deleteMany({});
        await this.prisma.ag_categories.deleteMany({});
        await this.prisma.games.deleteMany({});
        await this.prisma.providers.deleteMany({});
        await this.prisma.sports.deleteMany({});
        await this.prisma.bonuses.deleteMany({});
        await this.prisma.vip_tiers.deleteMany({});
        await this.prisma.settings.deleteMany({});
        await this.prisma.currencies.deleteMany({});

        console.log('✅ Cleanup completed');
    }
}

/**
 * Main seeding execution function
 */
export async function seedDatabase(): Promise<void> {
    const orchestrator = new SeedingOrchestrator();
    await orchestrator.execute();
}

/**
 * Cleanup function for development
 */
export async function cleanupSeededData(): Promise<void> {
    const orchestrator = new SeedingOrchestrator();
    await orchestrator.cleanup();
}
