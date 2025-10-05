import {
  rand,
  randEmail,
  randFirstName,
  randLastName,
  randPassword,
  randPhoneNumber,
  randCountry,
  randCity,
  randBoolean,
  randNumber,
  randUuid,
  randUserAgent,
  randIp,
  randBetweenDate,
  randRecentDate,
  randFutureDate,
  randAmount,
  randTransactionType
} from '@ngneat/falso';
import { REALISTIC_RANGES, CURRENCY_MAPPING } from '../config/constants';

/**
 * Random data generation utilities using @ngneat/falso
 * Provides realistic fake data for seeding
 */

export class RandomData {
  /**
   * Generate realistic user profile data
   */
  static generateUserProfile() {
    const firstName = rand(REALISTIC_RANGES.FIRST_NAMES);
    const lastName = rand(REALISTIC_RANGES.LAST_NAMES);
    const country = rand(REALISTIC_RANGES.COUNTRIES);

    return {
      username: `${firstName.toLowerCase()}${lastName.toLowerCase()}${randNumber({ min: 100, max: 999 })}`,
      email: randEmail({ firstName, lastName }),
      phone: randPhoneNumber(),
      firstName,
      lastName,
      country: { code: country.code, name: country.name },
      currency: country.currency,
      avatar: `avatar${randNumber({ min: 1, max: 10 })}.png`,
      password: randPassword({ length: 12 }),
      emailVerified: randBoolean(),
      phoneVerified: randBoolean(),
      kycVerified: false, // Most users won't have KYC initially
      status: 'active',
      role: 'user'
    };
  }

  /**
   * Generate realistic affiliate profile
   */
  static generateAffiliateProfile() {
    const firstName = rand(REALISTIC_RANGES.FIRST_NAMES);
    const lastName = rand(REALISTIC_RANGES.LAST_NAMES);

    return {
      username: `aff_${firstName.toLowerCase()}${randNumber({ min: 100, max: 999 })}`,
      firstName,
      lastName,
      email: randEmail({ firstName, lastName, provider: 'affiliate' }),
      referralCode: `AFF${randNumber({ min: 1000, max: 9999 })}`,
      status: 'active',
      role: 'affiliate',
      password: randPassword({ length: 12 })
    };
  }

  /**
   * Generate realistic financial amounts
   */
  static generateDepositAmount(): number {
    // Use triangular distribution for realistic deposit patterns
    // Most deposits are medium-sized, fewer very small or very large
    const rand1 = Math.random();
    const rand2 = Math.random();

    if (rand1 < 0.3) {
      // Small deposits (10-50)
      return randNumber({ min: 10, max: 50, precision: 2 });
    } else if (rand1 < 0.8) {
      // Medium deposits (50-500)
      return randNumber({ min: 50, max: 500, precision: 2 });
    } else {
      // Large deposits (500-1000)
      return randNumber({ min: 500, max: 1000, precision: 2 });
    }
  }

  /**
   * Generate realistic withdrawal amounts
   */
  static generateWithdrawalAmount(maxBalance: number): number {
    if (maxBalance < 50) return 0; // Can't withdraw if balance too low

    const maxWithdrawal = Math.min(maxBalance * 0.8, 2000); // Max 80% of balance or $2000
    const minWithdrawal = Math.max(50, maxBalance * 0.1); // Min $50 or 10% of balance

    return randNumber({
      min: minWithdrawal,
      max: maxWithdrawal,
      precision: 2
    });
  }

  /**
   * Generate realistic user agent and device info
   */
  static generateUserAgent() {
    const userAgent = rand(REALISTIC_RANGES.USER_AGENTS);
    const isMobile = /Mobile|iPhone|Android/.test(userAgent);

    return {
      userAgent,
      device: isMobile ? 'mobile' : 'desktop',
      os: this.extractOS(userAgent),
      browser: this.extractBrowser(userAgent),
      ip: randIp()
    };
  }

  /**
   * Extract OS from user agent string
   */
  private static extractOS(userAgent: string): string {
    if (userAgent.includes('Windows')) return 'Windows';
    if (userAgent.includes('Mac')) return 'macOS';
    if (userAgent.includes('Linux')) return 'Linux';
    if (userAgent.includes('Android')) return 'Android';
    if (userAgent.includes('iPhone') || userAgent.includes('iPad')) return 'iOS';
    return 'Unknown';
  }

  /**
   * Extract browser from user agent string
   */
  private static extractBrowser(userAgent: string): string {
    if (userAgent.includes('Chrome')) return 'Chrome';
    if (userAgent.includes('Firefox')) return 'Firefox';
    if (userAgent.includes('Safari')) return 'Safari';
    if (userAgent.includes('Edge')) return 'Edge';
    return 'Unknown';
  }

  /**
   * Generate realistic game selection
   */
  static generateGameSelection(games: Array<{ id: string; game_code: string; game_name: string; game_type: string }>) {
    if (games.length === 0) return null;

    // Weight game selection by category popularity
    const categoryWeights = {
      'SLOT': 60,
      'LIVE_CASINO': 20,
      'TABLE_GAMES': 15,
      'SPORT_BOOK': 5
    };

    const totalWeight = Object.values(categoryWeights).reduce((sum, weight) => sum + weight, 0);
    let random = Math.random() * totalWeight;

    let selectedCategory = 'SLOT';
    for (const [category, weight] of Object.entries(categoryWeights)) {
      random -= weight;
      if (random <= 0) {
        selectedCategory = category;
        break;
      }
    }

    // Filter games by selected category (using game_type as category)
    const categoryGames = games.filter(game => game.game_type === selectedCategory);

    if (categoryGames.length === 0) {
      // Fallback to any game if no games in selected category
      return rand(games);
    }

    return rand(categoryGames);
  }

  /**
   * Generate realistic session duration
   */
  static generateSessionDuration(): number {
    // Most sessions are short-medium, fewer very long sessions
    const rand = Math.random();

    if (rand < 0.4) {
      return randNumber({ min: 5, max: 15 }); // Short session
    } else if (rand < 0.8) {
      return randNumber({ min: 15, max: 45 }); // Medium session
    } else {
      return randNumber({ min: 45, max: 90 }); // Long session
    }
  }

  /**
   * Generate realistic bet amounts based on user type
   */
  static generateBetAmount(userType: 'high_roller' | 'casual' | 'vip' | 'normal'): number {
    const ranges = {
      high_roller: { min: 100, max: 1000 },
      casual: { min: 1, max: 25 },
      vip: { min: 50, max: 500 },
      normal: { min: 5, max: 100 }
    };

    const range = ranges[userType];
    return randNumber({ min: range.min, max: range.max, precision: 2 });
  }

  /**
   * Generate realistic currency selection
   */
  static generateCurrency() {
    const currencies = ['USD', 'EUR', 'GBP', 'BRL', 'CAD', 'AUD'];
    return rand(currencies);
  }

  /**
   * Generate realistic transaction descriptions
   */
  static generateTransactionDescription(type: 'deposit' | 'withdrawal' | 'bet' | 'win'): string {
    const descriptions = {
      deposit: [
        'Credit card deposit',
        'Bank transfer',
        'Cryptocurrency deposit',
        'E-wallet deposit',
        'Wire transfer'
      ],
      withdrawal: [
        'Bank withdrawal',
        'Cryptocurrency withdrawal',
        'E-wallet withdrawal',
        'Wire transfer withdrawal'
      ],
      bet: [
        'Casino bet',
        'Slot game bet',
        'Table game bet',
        'Live casino bet'
      ],
      win: [
        'Casino winnings',
        'Slot game winnings',
        'Jackpot winnings',
        'Tournament winnings'
      ]
    };

    return rand(descriptions[type]);
  }

  /**
   * Generate realistic geographic distribution
   */
  static generateGeographicData() {
    const regions = [
      { name: 'North America', weight: 35, countries: ['US', 'CA'] },
      { name: 'Europe', weight: 30, countries: ['GB', 'DE', 'FR', 'IT', 'ES'] },
      { name: 'Asia Pacific', weight: 20, countries: ['AU', 'JP', 'KR', 'SG'] },
      { name: 'Latin America', weight: 10, countries: ['BR', 'MX', 'AR'] },
      { name: 'Other', weight: 5, countries: ['ZA', 'EG', 'TR'] }
    ];

    const totalWeight = regions.reduce((sum, region) => sum + region.weight, 0);
    let random = Math.random() * totalWeight;

    let selectedRegion = regions[0];
    for (const region of regions) {
      random -= region.weight;
      if (random <= 0) {
        selectedRegion = region;
        break;
      }
    }

    const country = rand(selectedRegion.countries);
    const countryData = REALISTIC_RANGES.COUNTRIES.find(c => c.code === country);

    return {
      country: countryData,
      region: selectedRegion.name,
      timezone: this.getTimezoneForCountry(country)
    };
  }

  /**
   * Get timezone for a country code
   */
  private static getTimezoneForCountry(countryCode: string): string {
    const timezones: Record<string, string> = {
      'US': 'America/New_York',
      'CA': 'America/Toronto',
      'GB': 'Europe/London',
      'DE': 'Europe/Berlin',
      'FR': 'Europe/Paris',
      'BR': 'America/Sao_Paulo',
      'AU': 'Australia/Sydney'
    };

    return timezones[countryCode] || 'UTC';
  }

  /**
   * Generate realistic boolean values with weighted probability
   */
  static generateWeightedBoolean(trueWeight: number = 50): boolean {
    return Math.random() * 100 < trueWeight;
  }

  /**
   * Generate realistic UUID with optional prefix
   */
  static generateId(prefix?: string): string {
    const uuid = randUuid();
    return prefix ? `${prefix}_${uuid}` : uuid;
  }

  /**
   * Generate realistic alphanumeric codes
   */
  static generateCode(length: number = 8, type: 'alphanumeric' | 'numeric' | 'letters' = 'alphanumeric'): string {
    const chars = {
      alphanumeric: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
      numeric: '0123456789',
      letters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    };

    const charset = chars[type];
    let code = '';

    for (let i = 0; i < length; i++) {
      code += charset.charAt(Math.floor(Math.random() * charset.length));
    }

    return code;
  }
}