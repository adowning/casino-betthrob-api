// =============================================================================
// CORE USER MANAGEMENT
// =============================================================================
export * from './user';
export * from './session';
export * from './otp';
export * from './auth-log';
export * from './password-log';

// =============================================================================
// FINANCIAL & PAYMENT SYSTEMS
// =============================================================================
export * from './balance';
export * from './currency';
export * from './deposit';
export * from './withdraw';
export * from './transaction';

// =============================================================================
// CASINO & GAMING
// =============================================================================
export * from './game';
export * from './provider';
export * from './casino-log';
export * from './sport';

// AG Casino Integration
export * from './ag-game';
export * from './ag-category';
export * from './ag-log';
export * from './ag-payin-log';
export * from './ag-payout-log';

// GS Pay Integration
export * from './gs-pay-deposit-log';
export * from './gs-pay-withdraw-log';

// NowPay Integration
export * from './nowpay-currency';
export * from './nowpay-deposit-log';
export * from './nowpay-withdraw-log';

// =============================================================================
// BONUS & VIP SYSTEMS
// =============================================================================
export * from './bonus';
export * from './player-bonus';
export * from './vip-level';
export * from './vip-tiers';
export * from './vip-cashback';
export * from './vip-level-up-bonus';
export * from './vip-spin-prize';
export * from './vip-spin-reward';

// =============================================================================
// AFFILIATE & REFERRAL
// =============================================================================
export * from './referral-code';
export * from './affiliate';
export * from './affiliate-log';

// =============================================================================
// USER ENGAGEMENT
// =============================================================================
export * from './notification';
export * from './banner';
export * from './help';

// =============================================================================
// COMPLIANCE & SECURITY
// =============================================================================
export * from './kyc';
export * from './setting';
export * from './preference';

// =============================================================================
// COMMONLY USED TABLES AND TYPES
// =============================================================================

// Core user tables
export { users, currencies } from './user';
export { sessions } from './session';
export { otps } from './otp';
export { authLogs } from './auth-log';
export { passwordLogs } from './password-log';

// Financial tables
export { balances } from './balance';
export { deposits } from './deposit';
export { withdraws } from './withdraw';
export { transactions } from './transaction';

// Gaming tables
export { games } from './game';
export { providers } from './provider';
export { casinoLogs } from './casino-log';
export { sports } from './sport';

// Bonus tables
export { bonuses } from './bonus';
export { playerBonuses } from './player-bonus';
export { vipLevels } from './vip-level';
export { vipTiers } from './vip-tiers';

// =============================================================================
// COMMONLY USED TYPES
// =============================================================================

// Core user types
export type { User, NewUser, Currency, NewCurrency } from './user';
export type { Session, NewSession } from './session';
export type { Otp, NewOtp } from './otp';
export type { AuthLog, NewAuthLog } from './auth-log';
export type { PasswordLog, NewPasswordLog } from './password-log';

// Financial types
export type { Balance, NewBalance } from './balance';
export type { Deposit, NewDeposit } from './deposit';
export type { Withdraw, NewWithdraw } from './withdraw';
export type { Transaction, NewTransaction } from './transaction';

// Gaming types
export type { Game, NewGame } from './game';
export type { Provider, NewProvider } from './provider';
export type { CasinoLog, NewCasinoLog } from './casino-log';
export type { Sport, NewSport } from './sport';

// Bonus types
export type { Bonus, NewBonus } from './bonus';
export type { PlayerBonus, NewPlayerBonus } from './player-bonus';
export type { VipLevel, NewVipLevel } from './vip-level';
export type { VipTier, NewVipTier } from './vip-tiers';
