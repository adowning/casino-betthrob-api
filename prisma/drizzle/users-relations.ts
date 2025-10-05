import { relations } from 'drizzle-orm';
import { users } from './users';
import { agLogs } from './ag-logs';
import { agPayinLogs } from './ag-payin-logs';
import { agPayoutLogs } from './ag-payout-logs';
import { authLogs } from './auth-logs';
import { balances } from './balances';
import { casinoLogs } from './casino-logs';
import { deposits } from './deposits';
import { gsPayDepositLogs } from './gs-pay-deposit-logs';
import { gsPayWithdrawLogs } from './gs-pay-withdraw-logs';
import { kycs } from './kycs';
import { nowpayDepositLogs } from './nowpay-deposit-logs';
import { otps } from './otps';
import { passwordLogs } from './password-logs';
import { playerBonuses } from './player-bonuses';
import { preferences } from './preferences';
import { referralCodes } from './referral-codes';
import { sessions } from './sessions';
import { transactions } from './transactions';
import { currencies } from './currencies';
import { vipCashbacks } from './vip-cashbacks';
import { vipLevelUpBonuses } from './vipLevel-up-bonuses';
import { vipSpinRewards } from './vip-spin-rewards';
import { withdraws } from './withdraws';

export const usersRelations = relations(users, (helpers) => ({
    ag_logs: helpers.many(agLogs, { relationName: 'ag_logsTousers' }),
    ag_payin_logs: helpers.many(agPayinLogs, { relationName: 'ag_payin_logsTousers' }),
    ag_payout_logs: helpers.many(agPayoutLogs, { relationName: 'ag_payout_logsTousers' }),
    auth_logs: helpers.many(authLogs, { relationName: 'auth_logsTousers' }),
    balances: helpers.many(balances, { relationName: 'balancesTousers' }),
    casino_logs: helpers.many(casinoLogs, { relationName: 'casino_logsTousers' }),
    deposits: helpers.many(deposits, { relationName: 'depositsTousers' }),
    gs_pay_deposit_logs: helpers.many(gsPayDepositLogs, { relationName: 'gs_pay_deposit_logsTousers' }),
    gs_pay_withdraw_logs: helpers.many(gsPayWithdrawLogs, { relationName: 'gs_pay_withdraw_logsTousers' }),
    kycs: helpers.many(kycs, { relationName: 'kycsTousers' }),
    nowpay_deposit_logs: helpers.many(nowpayDepositLogs, { relationName: 'nowpay_deposit_logsTousers' }),
    otps: helpers.many(otps, { relationName: 'otpsTousers' }),
    password_logs_password_logs_actor_idTousers: helpers.many(passwordLogs, {
        relationName: 'password_logs_actor_idTousers'
    }),
    password_logs_password_logs_user_idTousers: helpers.many(passwordLogs, {
        relationName: 'password_logs_user_idTousers'
    }),
    player_bonuses: helpers.many(playerBonuses, { relationName: 'player_bonusesTousers' }),
    preferences: helpers.many(preferences, { relationName: 'preferencesTousers' }),
    referral_codes: helpers.many(referralCodes, { relationName: 'referral_codesTousers' }),
    sessions: helpers.many(sessions, { relationName: 'sessionsTousers' }),
    transactions: helpers.many(transactions, { relationName: 'transactionsTousers' }),
    currencies: helpers.one(currencies, {
        relationName: 'currenciesTousers',
        fields: [users.currency_id],
        references: [currencies.id]
    }),
    users: helpers.one(users, { relationName: 'usersTousers', fields: [users.invitor_id], references: [users.id] }),
    other_users: helpers.many(users, { relationName: 'usersTousers' }),
    vip_cashbacks: helpers.many(vipCashbacks, { relationName: 'usersTovip_cashbacks' }),
    vip_level_up_bonuses: helpers.many(vipLevelUpBonuses, { relationName: 'usersTovip_level_up_bonuses' }),
    vip_spin_rewards: helpers.many(vipSpinRewards, { relationName: 'usersTovip_spin_rewards' }),
    withdraws: helpers.many(withdraws, { relationName: 'usersTowithdraws' })
}));
