import affiliateLogsRoutes from './affiliateLogs';
import affiliatesRoutes from './affiliates';
import agCategoriesRoutes from './agCategories';
import agGamesRoutes from './agGames';
import agLogsRoutes from './agLogs';
import agPayinLogsRoutes from './agPayinLogs';
import agPayoutLogsRoutes from './agPayoutLogs';
import authLogsRoutes from './authLogs';
import balancesRoutes from './balances';
import bannersRoutes from './banners';
import bonusesRoutes from './bonuses';
import casinoLogsRoutes from './casinoLogs';
import currenciesRoutes from './currencies';
import depositsRoutes from './deposits';
import gamesRoutes from './games';
import gsPayDepositLogsRoutes from './gsPayDepositLogs';
import gsPayWithdrawLogsRoutes from './gsPayWithdrawLogs';
import helpsRoutes from './helps';
import kycsRoutes from './kycs';
import notificationsRoutes from './notifications';
import nowpayCurrenciesRoutes from './nowpayCurrencies';
import nowpayDepositLogsRoutes from './nowpayDepositLogs';
import otpsRoutes from './otps';
import passwordLogsRoutes from './passwordLogs';
import playerBonusesRoutes from './playerBonuses';
import preferencesRoutes from './preferences';
import providersRoutes from './providers';
import referralCodesRoutes from './referral-codes';
import sessionsRoutes from './sessions';
import settingsRoutes from './settings';
import sportsRoutes from './sports';
import transactionsRoutes from './transactions';
import usersRoutes from './users';
import vipCashbacksRoutes from './vipCashbacks';
import vipLevelUpBonusesRoutes from './vip-levelUpBonuses';
import vipLevelsRoutes from './vip-levels';
import vipSpinPrizesRoutes from './vip-spin-prizes';
import vipSpinRewardsRoutes from './vip-spinRewards';
import vipTiersRoutes from './vip-tiers';
import withdrawsRoutes from './withdraws';

export { affiliateLogsRoutes };
export { affiliatesRoutes };
export { agCategoriesRoutes };
export { agGamesRoutes };
export { agLogsRoutes };
export { agPayinLogsRoutes };
export { agPayoutLogsRoutes };
export { authLogsRoutes };
export { balancesRoutes };
export { bannersRoutes };
export { bonusesRoutes };
export { casinoLogsRoutes };
export { currenciesRoutes };
export { depositsRoutes };
export { gamesRoutes };
export { gsPayDepositLogsRoutes };
export { gsPayWithdrawLogsRoutes };
export { helpsRoutes };
export { kycsRoutes };
export { notificationsRoutes };
export { nowpayCurrenciesRoutes };
export { nowpayDepositLogsRoutes };
export { otpsRoutes };
export { passwordLogsRoutes };
export { playerBonusesRoutes };
export { preferencesRoutes };
export { providersRoutes };
export { referralCodesRoutes };
export { sessionsRoutes };
export { settingsRoutes };
export { sportsRoutes };
export { transactionsRoutes };
export { usersRoutes };
export { vipCashbacksRoutes };
export { vipLevelUpBonusesRoutes };
export { vipLevelsRoutes };
export { vipSpinPrizesRoutes };
export { vipSpinRewardsRoutes };
export { vipTiersRoutes };
export { withdrawsRoutes };

export const routes = {
    affiliateLogs: affiliateLogsRoutes,
    affiliates: affiliatesRoutes,
    agCategories: agCategoriesRoutes,
    agGames: agGamesRoutes,
    agLogs: agLogsRoutes,
    agPayinLogs: agPayinLogsRoutes,
    agPayoutLogs: agPayoutLogsRoutes,
    authLogs: authLogsRoutes,
    balances: balancesRoutes,
    banners: bannersRoutes,
    bonuses: bonusesRoutes,
    casinoLogs: casinoLogsRoutes,
    currencies: currenciesRoutes,
    deposits: depositsRoutes,
    games: gamesRoutes,
    gsPayDepositLogs: gsPayDepositLogsRoutes,
    gsPayWithdrawLogs: gsPayWithdrawLogsRoutes,
    helps: helpsRoutes,
    kycs: kycsRoutes,
    notifications: notificationsRoutes,
    nowpayCurrencies: nowpayCurrenciesRoutes,
    nowpayDepositLogs: nowpayDepositLogsRoutes,
    otps: otpsRoutes,
    passwordLogs: passwordLogsRoutes,
    playerBonuses: playerBonusesRoutes,
    preferences: preferencesRoutes,
    providers: providersRoutes,
    referralCodes: referralCodesRoutes,
    sessions: sessionsRoutes,
    settings: settingsRoutes,
    sports: sportsRoutes,
    transactions: transactionsRoutes,
    users: usersRoutes,
    vipCashbacks: vipCashbacksRoutes,
    vipLevelUpBonuses: vipLevelUpBonusesRoutes,
    vipLevels: vipLevelsRoutes,
    vipSpinPrizes: vipSpinPrizesRoutes,
    vipSpinRewards: vipSpinRewardsRoutes,
    vipTiers: vipTiersRoutes,
    withdraws: withdrawsRoutes
};

/**
 * Registers all generated API routes with a Hono app instance.
 * This provides a convenient way to mount all routes at once instead of manually.
 *
 * @param app The Hono app instance (can be Hono or OpenAPIHono)
 * @param options Configuration options for route registration
 *   - prefix: URL prefix for all routes (e.g., '/api')
 * @returns The app instance with routes registered
 */
export function registerAllRoutes<
    T extends {
        route: <P extends string, H>(path: P, handler: H) => T;
    }
>(
    app: T,
    options: {
        prefix?: string;
    } = {}
) {
    const { prefix = '' } = options;

    // Mount AffiliateLogs routes
    app.route(`${prefix}/affiliateLogss`, affiliateLogsRoutes);

    // Mount Affiliates routes
    app.route(`${prefix}/affiliatess`, affiliatesRoutes);

    // Mount AgCategories routes
    app.route(`${prefix}/agCategoriess`, agCategoriesRoutes);

    // Mount AgGames routes
    app.route(`${prefix}/agGamess`, agGamesRoutes);

    // Mount AgLogs routes
    app.route(`${prefix}/agLogss`, agLogsRoutes);

    // Mount AgPayinLogs routes
    app.route(`${prefix}/agPayinLogss`, agPayinLogsRoutes);

    // Mount AgPayoutLogs routes
    app.route(`${prefix}/agPayoutLogss`, agPayoutLogsRoutes);

    // Mount AuthLogs routes
    app.route(`${prefix}/authLogss`, authLogsRoutes);

    // Mount Balances routes
    app.route(`${prefix}/balancess`, balancesRoutes);

    // Mount Banners routes
    app.route(`${prefix}/bannerss`, bannersRoutes);

    // Mount Bonuses routes
    app.route(`${prefix}/bonusess`, bonusesRoutes);

    // Mount CasinoLogs routes
    app.route(`${prefix}/casinoLogss`, casinoLogsRoutes);

    // Mount Currencies routes
    app.route(`${prefix}/currenciess`, currenciesRoutes);

    // Mount Deposits routes
    app.route(`${prefix}/depositss`, depositsRoutes);

    // Mount Games routes
    app.route(`${prefix}/gamess`, gamesRoutes);

    // Mount GsPayDepositLogs routes
    app.route(`${prefix}/gsPayDepositLogss`, gsPayDepositLogsRoutes);

    // Mount GsPayWithdrawLogs routes
    app.route(`${prefix}/gsPayWithdrawLogss`, gsPayWithdrawLogsRoutes);

    // Mount Helps routes
    app.route(`${prefix}/helpss`, helpsRoutes);

    // Mount Kycs routes
    app.route(`${prefix}/kycss`, kycsRoutes);

    // Mount Notifications routes
    app.route(`${prefix}/notificationss`, notificationsRoutes);

    // Mount NowpayCurrencies routes
    app.route(`${prefix}/nowpayCurrenciess`, nowpayCurrenciesRoutes);

    // Mount NowpayDepositLogs routes
    app.route(`${prefix}/nowpayDepositLogss`, nowpayDepositLogsRoutes);

    // Mount Otps routes
    app.route(`${prefix}/otpss`, otpsRoutes);

    // Mount PasswordLogs routes
    app.route(`${prefix}/passwordLogss`, passwordLogsRoutes);

    // Mount PlayerBonuses routes
    app.route(`${prefix}/playerBonusess`, playerBonusesRoutes);

    // Mount Preferences routes
    app.route(`${prefix}/preferencess`, preferencesRoutes);

    // Mount Providers routes
    app.route(`${prefix}/providerss`, providersRoutes);

    // Mount ReferralCodes routes
    app.route(`${prefix}/referral-codess`, referralCodesRoutes);

    // Mount Sessions routes
    app.route(`${prefix}/sessionss`, sessionsRoutes);

    // Mount Settings routes
    app.route(`${prefix}/settingss`, settingsRoutes);

    // Mount Sports routes
    app.route(`${prefix}/sportss`, sportsRoutes);

    // Mount Transactions routes
    app.route(`${prefix}/transactionss`, transactionsRoutes);

    // Mount Users routes
    app.route(`${prefix}/userss`, usersRoutes);

    // Mount VipCashbacks routes
    app.route(`${prefix}/vipCashbackss`, vipCashbacksRoutes);

    // Mount VipLevelUpBonuses routes
    app.route(`${prefix}/vip-levelUpBonusess`, vipLevelUpBonusesRoutes);

    // Mount VipLevels routes
    app.route(`${prefix}/vip-levelss`, vipLevelsRoutes);

    // Mount VipSpinPrizes routes
    app.route(`${prefix}/vip-spin-prizess`, vipSpinPrizesRoutes);

    // Mount VipSpinRewards routes
    app.route(`${prefix}/vip-spinRewardss`, vipSpinRewardsRoutes);

    // Mount VipTiers routes
    app.route(`${prefix}/vip-tierss`, vipTiersRoutes);

    // Mount Withdraws routes
    app.route(`${prefix}/withdrawss`, withdrawsRoutes);

    return app;
}

export default routes;
