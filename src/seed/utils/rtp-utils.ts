import { SEEDING_CONFIG } from '../config/constants';

/**
 * RTP (Return to Player) calculation utilities for realistic gaming simulation
 */

export class RTPUtils {
  /**
   * Generate realistic RTP outcome for a bet
   * Implements 80% RTP with realistic variance
   */
  static generateRTPOutcome(betAmount: number): { type: 'win' | 'loss'; amount: number } {
    const rand = Math.random();

    if (rand < SEEDING_CONFIG.RTP_TARGET) {
      // Win outcome - calculate realistic win amount
      return {
        type: 'win',
        amount: this.calculateWinAmount(betAmount)
      };
    } else {
      // Loss outcome
      return {
        type: 'loss',
        amount: 0
      };
    }
  }

  /**
   * Calculate realistic win amount based on bet and game characteristics
   */
  private static calculateWinAmount(betAmount: number): number {
    // Different win patterns for different game types
    const winMultiplier = this.weightedRandom([
      { value: 1.2, weight: 40 },   // Small wins (1.2x bet)
      { value: 2.5, weight: 25 },   // Medium wins (2.5x bet)
      { value: 5.0, weight: 15 },   // Large wins (5x bet)
      { value: 10.0, weight: 10 },  // Big wins (10x bet)
      { value: 25.0, weight: 8 },   // Jackpot wins (25x bet)
      { value: 100.0, weight: 2 }   // Mega wins (100x bet)
    ]);

    return Math.round(betAmount * winMultiplier * 100) / 100; // Round to 2 decimal places
  }

  /**
   * Calculate bet amount based on user balance and behavior pattern
   */
  static calculateBetAmount(
    balance: number,
    behaviorPattern: 'conservative' | 'normal' | 'aggressive' | 'vip'
  ): number {
    const patterns = {
      conservative: { min: 0.02, max: 0.05 }, // 2-5% of balance
      normal: { min: 0.05, max: 0.10 },       // 5-10% of balance
      aggressive: { min: 0.10, max: 0.25 },   // 10-25% of balance
      vip: { min: 0.15, max: 0.30 }          // 15-30% of balance
    };

    const pattern = patterns[behaviorPattern];
    const betPercentage = pattern.min + Math.random() * (pattern.max - pattern.min);
    const betAmount = balance * betPercentage;

    // Ensure minimum bet of $1 and maximum bet of $1000
    return Math.max(1, Math.min(1000, Math.round(betAmount * 100) / 100));
  }

  /**
   * Generate realistic session RTP (should average 80% over time)
   */
  static generateSessionRTP(gameCount: number): number {
    // Sessions should vary around 80% RTP with realistic variance
    const baseRTP = 0.8;
    const variance = 0.15; // 15% variance

    // Generate RTP with normal distribution around target
    const randomFactor = (Math.random() + Math.random() + Math.random()) / 3; // Triangular distribution
    const sessionRTP = baseRTP + (randomFactor - 0.5) * variance * 2;

    // Clamp between 20% and 140% for realism
    return Math.max(0.2, Math.min(1.4, sessionRTP));
  }

  /**
   * Calculate expected value for RTP verification
   */
  static calculateExpectedValue(betAmount: number, rtp: number): number {
    return betAmount * rtp;
  }

  /**
   * Verify RTP accuracy over a series of bets
   */
  static verifyRTPAccuracy(bets: Array<{ bet: number; win: number }>): {
    actualRTP: number;
    expectedRTP: number;
    variance: number;
    totalBets: number;
    totalWagered: number;
    totalReturned: number;
  } {
    const totalWagered = bets.reduce((sum, bet) => sum + bet.bet, 0);
    const totalReturned = bets.reduce((sum, bet) => sum + bet.win, 0);

    const actualRTP = totalWagered > 0 ? totalReturned / totalWagered : 0;
    const expectedRTP = SEEDING_CONFIG.RTP_TARGET;
    const variance = Math.abs(actualRTP - expectedRTP);

    return {
      actualRTP,
      expectedRTP,
      variance,
      totalBets: bets.length,
      totalWagered,
      totalReturned
    };
  }

  /**
   * Generate RTP-adjusted win amounts to maintain target RTP
   */
  static generateRTPAdjustedWin(betAmount: number, currentSessionRTP: number): number {
    const targetRTP = SEEDING_CONFIG.RTP_TARGET;
    const rtpDifference = targetRTP - currentSessionRTP;

    // Adjust win probability and amounts based on current session RTP
    let adjustedRTP = targetRTP;

    if (currentSessionRTP < targetRTP - 0.05) {
      // Session RTP is too low, increase win rate
      adjustedRTP = targetRTP + 0.1;
    } else if (currentSessionRTP > targetRTP + 0.05) {
      // Session RTP is too high, decrease win rate
      adjustedRTP = targetRTP - 0.1;
    }

    const rand = Math.random();
    if (rand < adjustedRTP) {
      return this.calculateWinAmount(betAmount);
    }

    return 0;
  }

  /**
   * Weighted random selection for realistic outcomes
   */
  private static weightedRandom<T>(items: Array<{ value: T; weight: number }>): T {
    const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
    let random = Math.random() * totalWeight;

    for (const item of items) {
      random -= item.weight;
      if (random <= 0) {
        return item.value;
      }
    }

    return items[items.length - 1].value;
  }

  /**
   * Generate realistic losing streaks and winning streaks
   */
  static generateStreakPattern(): 'hot' | 'cold' | 'normal' {
    return this.weightedRandom([
      { value: 'hot' as const, weight: 20 },    // Winning streak
      { value: 'cold' as const, weight: 20 },   // Losing streak
      { value: 'normal' as const, weight: 60 }  // Normal pattern
    ]);
  }

  /**
   * Apply streak pattern to RTP calculation
   */
  static applyStreakToRTP(baseRTP: number, streak: 'hot' | 'cold' | 'normal'): number {
    switch (streak) {
      case 'hot':
        return Math.min(0.95, baseRTP + 0.15); // Increase RTP for hot streak
      case 'cold':
        return Math.max(0.3, baseRTP - 0.3);   // Decrease RTP for cold streak
      default:
        return baseRTP;
    }
  }
}