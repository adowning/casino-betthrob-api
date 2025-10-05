import { AG_CURRENCY_OBJ } from '../../config/static';

// Seeding configuration constants
export const SEEDING_CONFIG = {
  // User configuration
  TOTAL_USERS: 10,
  AFFILIATES_COUNT: 3,
  USERS_PER_AFFILIATE: Math.floor(10 / 3), // Distribute users among affiliates

  // Time configuration
  HISTORICAL_DAYS: 365,
  START_DATE: new Date('2024-01-01'),
  END_DATE: new Date('2024-12-31'),

  // Gaming configuration
  RTP_TARGET: 0.8, // 80% Return to Player
  SESSION_COUNT_PER_DAY: { min: 1, max: 5 },
  GAMES_PER_SESSION: { min: 3, max: 15 },
  SESSION_DURATION_MINUTES: { min: 5, max: 45 },

  // Financial configuration
  DEPOSIT_FREQUENCY_PER_MONTH: { min: 5, max: 30 },
  WITHDRAWAL_FREQUENCY_PER_MONTH: { min: 0, max: 5 },
  DEPOSIT_AMOUNT_RANGE: { min: 10, max: 1000 },
  WITHDRAWAL_AMOUNT_RANGE: { min: 50, max: 2000 },

  // Balance configuration
  INITIAL_BALANCE_RANGE: { min: 100, max: 1000 },

  // VIP configuration
  VIP_LEVELS: [
    { name: 'Bronze', xp: 1000, levelUpBonus: 5 },
    { name: 'Silver', xp: 5000, levelUpBonus: 25 },
    { name: 'Gold', xp: 17000, levelUpBonus: 50 },
    { name: 'Platinum', xp: 49000, levelUpBonus: 120 },
    { name: 'Diamond', xp: 129000, levelUpBonus: 250 }
  ],

  // Bonus configuration
  BONUS_CAMPAIGNS: [
    {
      name: 'Welcome Bonus',
      percent: 100,
      multiply: 1,
      option: 'welcome',
      minBet: 10,
      maxBet: 100,
      slot: true,
      casino: false,
      autoCalc: true,
      expireDate: 30 // days
    },
    {
      name: 'Slot Booster',
      percent: 50,
      multiply: 2,
      option: 'slot',
      minBet: 5,
      maxBet: 500,
      slot: true,
      casino: false,
      autoCalc: true,
      expireDate: 7
    },
    {
      name: 'Casino Bonus',
      percent: 75,
      multiply: 1.5,
      option: 'casino',
      minBet: 25,
      maxBet: 1000,
      slot: false,
      casino: true,
      autoCalc: true,
      expireDate: 14
    }
  ]
} as const;

// Currency mapping for AG integration
export const CURRENCY_MAPPING = {
  USD: 'US_USD',
  EUR: 'DE_EUR',
  GBP: 'GB_GBP',
  BRL: 'BR_BRL',
  ...AG_CURRENCY_OBJ
} as const;

// Game categories and types
export const GAME_CATEGORIES = [
  { name: 'Slots', code: 'SLOT', percentage: 60 },
  { name: 'Live Casino', code: 'LIVE_CASINO', percentage: 20 },
  { name: 'Table Games', code: 'TABLE_GAMES', percentage: 15 },
  { name: 'Sports', code: 'SPORT_BOOK', percentage: 5 }
] as const;

// User behavior patterns
export const USER_BEHAVIOR_PATTERNS = {
  HIGH_ROLLER: {
    betPercentage: { min: 0.1, max: 0.25 }, // 10-25% of balance
    sessionLength: { min: 30, max: 60 },
    depositAmount: { min: 500, max: 5000 }
  },
  CASUAL_PLAYER: {
    betPercentage: { min: 0.02, max: 0.05 }, // 2-5% of balance
    sessionLength: { min: 10, max: 25 },
    depositAmount: { min: 20, max: 200 }
  },
  VIP_PLAYER: {
    betPercentage: { min: 0.05, max: 0.15 }, // 5-15% of balance
    sessionLength: { min: 45, max: 90 },
    depositAmount: { min: 1000, max: 10000 }
  }
} as const;

// Realistic data ranges
export const REALISTIC_RANGES = {
  // Names and personal info
  FIRST_NAMES: ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emma', 'Chris', 'Lisa', 'Mark', 'Anna'],
  LAST_NAMES: ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'],

  // Geographic data
  COUNTRIES: [
    { code: 'US', name: 'United States', currency: 'USD' },
    { code: 'GB', name: 'United Kingdom', currency: 'GBP' },
    { code: 'DE', name: 'Germany', currency: 'EUR' },
    { code: 'FR', name: 'France', currency: 'EUR' },
    { code: 'BR', name: 'Brazil', currency: 'BRL' },
    { code: 'CA', name: 'Canada', currency: 'CAD' },
    { code: 'AU', name: 'Australia', currency: 'AUD' }
  ],

  // Device and browser patterns
  USER_AGENTS: [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
    'Mozilla/5.0 (Linux; Android 10; SM-G975F) AppleWebKit/537.36'
  ],

  // IP address ranges (realistic for different regions)
  IP_RANGES: {
    US: ['192.168.1.0/24', '10.0.0.0/8'],
    EU: ['172.16.0.0/12'],
    ASIA: ['203.0.113.0/24']
  }
} as const;

// Error handling configuration
export const SEEDING_ERRORS = {
  MAX_RETRY_ATTEMPTS: 3,
  BATCH_SIZE: 100,
  TRANSACTION_TIMEOUT: 30000, // 30 seconds
  LOG_LEVEL: 'info'
} as const;

export default SEEDING_CONFIG;