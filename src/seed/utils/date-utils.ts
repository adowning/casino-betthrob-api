import { SEEDING_CONFIG } from '../config/constants';

/**
 * Date utility functions for seeding historical data
 */

export class DateUtils {
  /**
   * Generate a random date between start and end date
   */
  static randomDateBetween(startDate: Date, endDate: Date): Date {
    const start = startDate.getTime();
    const end = endDate.getTime();
    const randomTime = start + Math.random() * (end - start);
    return new Date(randomTime);
  }

  /**
   * Generate a random date within the seeding period
   */
  static randomHistoricalDate(): Date {
    return this.randomDateBetween(SEEDING_CONFIG.START_DATE, SEEDING_CONFIG.END_DATE);
  }

  /**
   * Generate dates with realistic temporal distribution
   * More activity on evenings and weekends
   */
  static generateSessionDate(baseDate: Date): Date {
    const hour = this.weightedRandom([
      { value: 9, weight: 5 },   // Morning
      { value: 14, weight: 10 }, // Afternoon
      { value: 19, weight: 25 }, // Evening (peak)
      { value: 22, weight: 15 }, // Night
      { value: 2, weight: 5 }    // Late night
    ]);

    const minute = Math.floor(Math.random() * 60);
    const sessionDate = new Date(baseDate);
    sessionDate.setHours(hour, minute, 0, 0);

    return sessionDate;
  }

  /**
   * Generate multiple dates for a day with realistic patterns
   */
  static generateDailySessionDates(date: Date): Date[] {
    const sessionCount = this.weightedRandom([
      { value: 1, weight: 30 },
      { value: 2, weight: 40 },
      { value: 3, weight: 20 },
      { value: 4, weight: 8 },
      { value: 5, weight: 2 }
    ]);

    const dates: Date[] = [];
    for (let i = 0; i < sessionCount; i++) {
      dates.push(this.generateSessionDate(date));
    }

    return dates.sort((a, b) => a.getTime() - b.getTime());
  }

  /**
   * Generate dates for a month with weekend/weekday patterns
   */
  static generateMonthlySessionDates(year: number, month: number): Date[] {
    const dates: Date[] = [];
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
      const currentDate = new Date(year, month, day);
      const dayOfWeek = currentDate.getDay();

      // Weekend vs weekday activity
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      const activityMultiplier = isWeekend ? 1.5 : 1.0;

      const sessionsPerDay = Math.floor(
        (SEEDING_CONFIG.SESSION_COUNT_PER_DAY.min +
         Math.random() * (SEEDING_CONFIG.SESSION_COUNT_PER_DAY.max -
                         SEEDING_CONFIG.SESSION_COUNT_PER_DAY.min)) * activityMultiplier
      );

      for (let i = 0; i < sessionsPerDay; i++) {
        dates.push(this.generateSessionDate(currentDate));
      }
    }

    return dates;
  }

  /**
   * Generate deposit/withdrawal dates for a user over time
   */
  static generateFinancialEventDates(
    startDate: Date,
    endDate: Date,
    frequencyPerMonth: { min: number; max: number }
  ): Date[] {
    const dates: Date[] = [];
    const totalMonths = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 30));

    for (let month = 0; month < totalMonths; month++) {
      const monthStart = new Date(startDate.getFullYear(), startDate.getMonth() + month, 1);
      const monthEnd = new Date(startDate.getFullYear(), startDate.getMonth() + month + 1, 0);

      const eventsThisMonth = frequencyPerMonth.min +
        Math.floor(Math.random() * (frequencyPerMonth.max - frequencyPerMonth.min + 1));

      for (let i = 0; i < eventsThisMonth; i++) {
        const eventDate = this.randomDateBetween(monthStart, monthEnd);
        // Add some realistic timing (avoid too early/late hours)
        eventDate.setHours(
          8 + Math.floor(Math.random() * 14), // 8 AM to 10 PM
          Math.floor(Math.random() * 60),
          0,
          0
        );
        dates.push(eventDate);
      }
    }

    return dates.sort((a, b) => a.getTime() - b.getTime());
  }

  /**
   * Weighted random selection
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
   * Generate realistic time gaps between events
   */
  static generateTimeGap(minMinutes: number, maxMinutes: number): number {
    return Math.floor(minMinutes + Math.random() * (maxMinutes - minMinutes));
  }

  /**
   * Format date for logging
   */
  static formatForLog(date: Date): string {
    return date.toISOString().replace('T', ' ').substring(0, 19);
  }

  /**
   * Get date with offset in days
   */
  static addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  /**
   * Get date with offset in hours
   */
  static addHours(date: Date, hours: number): Date {
    const result = new Date(date);
    result.setHours(result.getHours() + hours);
    return result;
  }

  /**
   * Get date with offset in minutes
   */
  static addMinutes(date: Date, minutes: number): Date {
    const result = new Date(date);
    result.setMinutes(result.getMinutes() + minutes);
    return result;
  }

  /**
   * Get date with offset in seconds
   */
  static addSeconds(date: Date, seconds: number): Date {
    const result = new Date(date);
    result.setSeconds(result.getSeconds() + seconds);
    return result;
  }
}