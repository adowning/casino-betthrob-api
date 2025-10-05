import { defineag_logsFactory } from '../../__generated__/fabbrica';
import { definecasino_logsFactory } from '../../__generated__/fabbrica';
import { defineplayer_bonusesFactory } from '../../__generated__/fabbrica';
import { definevip_level_up_bonusesFactory } from '../../__generated__/fabbrica';
import { Prisma } from '../../prisma';
import { SEEDING_CONFIG, CURRENCY_MAPPING } from '../config/constants';
import { RTPUtils } from '../utils/rtp-utils';
import { RandomData } from '../utils/random-data';
import { DateUtils } from '../utils/date-utils';

/**
 * Sophisticated betting simulation following ag-casino.controller logic
 * Implements realistic gaming behavior with bonus and VIP calculations
 */

export interface BettingSession {
    userId: string;
    gameId: string;
    startTime: Date;
    endTime: Date;
    totalBets: number;
    totalWagered: number;
    totalWon: number;
    netResult: number;
    bets: BettingAction[];
}

export interface BettingAction {
    type: 'bet' | 'win' | 'cancel';
    amount: number;
    timestamp: Date;
    gameCode: string;
    roundId?: string;
    outcome?: 'win' | 'loss';
    winAmount?: number;
    transactionId: string;
    agLogId: string;
    casinoLogId: string;
}

/**
 * Main betting simulation engine
 */
export class BettingSimulationEngine {
    private sessionRTP: number = 0;
    private totalWagered: number = 0;
    private totalReturned: number = 0;

    /**
     * Simulate a complete gaming session for a user
     */
    async simulateGamingSession(
        userId: string,
        gameId: string,
        availableGames: Array<{ id: string; game_code: string; game_name: string; game_type: string }>,
        startTime: Date,
        sessionDuration: number = 30 // minutes
    ): Promise<BettingSession> {
        const session: BettingSession = {
            userId,
            gameId,
            startTime,
            endTime: DateUtils.addMinutes(startTime, sessionDuration),
            totalBets: 0,
            totalWagered: 0,
            totalWon: 0,
            netResult: 0,
            bets: []
        };

        // Generate realistic number of games per session
        const gamesInSession = Math.floor(
            SEEDING_CONFIG.GAMES_PER_SESSION.min +
                Math.random() * (SEEDING_CONFIG.GAMES_PER_SESSION.max - SEEDING_CONFIG.GAMES_PER_SESSION.min)
        );

        let currentTime = new Date(startTime);

        for (let i = 0; i < gamesInSession; i++) {
            // Add realistic delay between games (30 seconds to 3 minutes)
            currentTime = DateUtils.addSeconds(currentTime, 30 + Math.random() * 150);

            if (currentTime >= session.endTime) break;

            const game = RandomData.generateGameSelection(availableGames);
            if (!game) continue;

            // Simulate bet outcome
            const betAmount = RTPUtils.calculateBetAmount(1000, 'normal'); // Assume $1000 balance
            const outcome = RTPUtils.generateRTPOutcome(betAmount);

            // Create bet action
            const betAction: BettingAction = {
                type: 'bet',
                amount: betAmount,
                timestamp: new Date(currentTime),
                gameCode: game.game_code,
                roundId: `round_${Date.now()}_${i}`,
                transactionId: `bet_txn_${Date.now()}_${i}`,
                agLogId: `ag_log_${Date.now()}_${i}`,
                casinoLogId: `casino_log_${Date.now()}_${i}`
            };

            session.bets.push(betAction);
            session.totalBets++;
            session.totalWagered += betAmount;

            // Update RTP tracking
            this.totalWagered += betAmount;

            if (outcome.type === 'win') {
                // Create win action
                const winAction: BettingAction = {
                    type: 'win',
                    amount: outcome.amount,
                    timestamp: DateUtils.addSeconds(currentTime, 5), // Win 5 seconds after bet
                    gameCode: game.game_code,
                    roundId: betAction.roundId,
                    outcome: 'win',
                    winAmount: outcome.amount,
                    transactionId: `win_txn_${Date.now()}_${i}`,
                    agLogId: `ag_log_win_${Date.now()}_${i}`,
                    casinoLogId: `casino_log_win_${Date.now()}_${i}`
                };

                session.bets.push(winAction);
                session.totalWon += outcome.amount;
                this.totalReturned += outcome.amount;
            }

            // Update session RTP
            if (this.totalWagered > 0) {
                this.sessionRTP = this.totalReturned / this.totalWagered;
            }
        }

        session.netResult = session.totalWon - session.totalWagered;
        return session;
    }

    /**
     * Create AG logs following ag-casino.controller.ts bet logic (lines 273-336)
     */
    async createAGBetLog(userId: string, gameCode: string, betAmount: number, currency: string, roundId?: string) {
        const agCurrency = CURRENCY_MAPPING[currency as keyof typeof CURRENCY_MAPPING] || 'US_USD';

        return await defineag_logsFactory({
            defaultData: async () => ({ users: { connect: { id: '' } } })
        }).create({
            users: { connect: { id: userId } },
            game_code: gameCode,
            round_id: roundId || `round_${Date.now()}`,
            currency_code: agCurrency,
            type: 'BET',
            status: 'accept',
            order_no: `order_${Date.now()}`,
            bet_amount: betAmount,
            win_amount: 0, // Will be updated on win
            is_end: false,
            created_at: new Date(),
            updated_at: new Date()
        });
    }

    /**
     * Create AG logs for win following ag-casino.controller.ts win logic (lines 338-389)
     */
    async createAGWinLog(
        userId: string,
        gameCode: string,
        betAmount: number,
        winAmount: number,
        currency: string,
        roundId?: string
    ) {
        const agCurrency = CURRENCY_MAPPING[currency as keyof typeof CURRENCY_MAPPING] || 'US_USD';

        return await defineag_logsFactory({
            defaultData: async () => ({ users: { connect: { id: '' } } })
        }).create({
            users: { connect: { id: userId } },
            game_code: gameCode,
            round_id: roundId || `round_${Date.now()}`,
            currency_code: agCurrency,
            type: 'SETTLED',
            status: 'accept',
            order_no: `order_${Date.now()}`,
            bet_amount: betAmount,
            win_amount: winAmount,
            is_end: true,
            created_at: new Date(),
            updated_at: new Date()
        });
    }

    /**
     * Create casino logs following the controller payload structure
     */
    async createCasinoLog(
        userId: string,
        productCode: number,
        gameType: string,
        gameCode: string,
        betAmount: number,
        winAmount: number,
        currency: string,
        action: string
    ) {
        return await definecasino_logsFactory({
            defaultData: async () => ({ users: { connect: { id: '' } } })
        }).create({
            users: { connect: { id: userId } },
            product_code: productCode,
            game_type: gameType,
            game_code: gameCode,
            round_id: `round_${Date.now()}`,
            channel_code: 'WEB',
            action: action,
            wager_code: `wager_${Date.now()}`,
            wager_status: action === 'bet' ? 'BET' : 'SETTLED',
            wager_type: 'NORMAL',
            currency: currency,
            amount: action === 'bet' ? -betAmount : winAmount,
            bet_amount: betAmount,
            valid_bet_amount: betAmount,
            prize_amount: winAmount,
            tip_amount: 0,
            settled_at: Math.floor(Date.now() / 1000),
            created_at: Math.floor(Date.now() / 1000),
            updated_at: new Date(),
            payload: {
                gameCode,
                betAmount,
                winAmount,
                currency,
                timestamp: Date.now()
            }
        });
    }

    /**
     * Create player bonus following player-bonus.service.ts logic
     */
    async createPlayerBonus(userId: string, bonusId: string, betAmount: number, gameType: 'slot' | 'casino') {
        // Calculate goal amount based on bonus type
        const goalAmount = betAmount * 10; // Example: 10x wagering requirement

        return await defineplayer_bonusesFactory({
            defaultData: async () => ({ users: { connect: { id: '' } }, bonuses: { connect: { id: '' } } })
        }).create({
            users: { connect: { id: userId } },
            bonuses: { connect: { id: bonusId } },
            amount: 0, // Starting bonus amount
            process_amount: betAmount, // Amount already wagered
            goal_amount: goalAmount,
            bets_ids: [], // Will be populated with transaction IDs
            status: betAmount >= goalAmount ? 'active' : 'pending',
            created_at: new Date(),
            updated_at: new Date()
        });
    }

    /**
     * Create VIP level up bonus following vipLevel-up-bonus.service.ts logic
     */
    async createVipLevelUpBonus(
        userId: string,
        turnover: number,
        vipLevel: { name: string; xp: number; levelUpBonus: number }
    ) {
        return await definevip_level_up_bonusesFactory({
            defaultData: async () => ({ users: { connect: { id: '' } } })
        }).create({
            users: { connect: { id: userId } },
            claimed: false,
            amount: vipLevel.levelUpBonus,
            level_name: vipLevel.name,
            level_xp: vipLevel.xp,
            created_at: new Date(),
            updated_at: new Date()
        });
    }

    /**
     * Simulate complete bet flow including all related records
     */
    async simulateCompleteBetFlow(
        userId: string,
        game: { id: string; game_code: string; game_name: string },
        betAmount: number,
        currency: string,
        currentBalance: number,
        availableBonuses: Array<{ id: string; option: string; slot: boolean; casino: boolean }>
    ) {
        const timestamp = new Date();

        // 1. Create AG bet log (following ag-casino.controller.ts lines 273-336)
        const agBetLog = await this.createAGBetLog(userId, game.game_code, betAmount, currency);

        // 2. Create casino log for bet
        const casinoBetLog = await this.createCasinoLog(
            userId,
            1, // product code
            'SLOT',
            game.game_code,
            betAmount,
            0, // No win yet
            currency,
            'bet'
        );

        // 3. Update player bonuses (following player-bonus.service.ts)
        for (const bonus of availableBonuses) {
            if (
                (bonus.slot && game.game_code.includes('SLOT')) ||
                (bonus.casino && game.game_code.includes('CASINO'))
            ) {
                await this.createPlayerBonus(userId, bonus.id, betAmount, bonus.slot ? 'slot' : 'casino');
            }
        }

        // 4. Generate RTP outcome
        const outcome = RTPUtils.generateRTPOutcome(betAmount);

        if (outcome.type === 'win') {
            // 5. Process win (following ag-casino.controller.ts lines 338-389)
            const agWinLog = await this.createAGWinLog(
                userId,
                game.game_code,
                betAmount,
                outcome.amount,
                currency,
                agBetLog.round_id || undefined
            );

            // 6. Create casino log for win
            const casinoWinLog = await this.createCasinoLog(
                userId,
                1,
                'SLOT',
                game.game_code,
                betAmount,
                outcome.amount,
                currency,
                'settle'
            );

            return {
                bet: { agLog: agBetLog, casinoLog: casinoBetLog },
                win: { agLog: agWinLog, casinoLog: casinoWinLog, amount: outcome.amount },
                netResult: outcome.amount - betAmount
            };
        }

        return {
            bet: { agLog: agBetLog, casinoLog: casinoBetLog },
            win: null,
            netResult: -betAmount
        };
    }

    /**
     * Simulate realistic user behavior over time
     */
    async simulateUserBehavior(
        userId: string,
        games: Array<{ id: string; game_code: string; game_name: string; game_type: string }>,
        startDate: Date,
        endDate: Date,
        userType: 'high_roller' | 'casual' | 'vip' | 'normal' = 'normal'
    ) {
        const sessions = [];
        const currentDate = new Date(startDate);

        while (currentDate <= endDate) {
            // Generate daily sessions
            const dailySessions = DateUtils.generateDailySessionDates(currentDate);

            for (const sessionTime of dailySessions) {
                const sessionDuration = RandomData.generateSessionDuration();
                const randomGame = RandomData.generateGameSelection(games);

                if (randomGame) {
                    const session = await this.simulateGamingSession(
                        userId,
                        randomGame.id,
                        games,
                        sessionTime,
                        sessionDuration
                    );

                    sessions.push(session);
                }
            }

            currentDate.setDate(currentDate.getDate() + 1);
        }

        return sessions;
    }

    /**
     * Get current session RTP for monitoring
     */
    getCurrentSessionRTP(): number {
        return this.sessionRTP;
    }

    /**
     * Reset RTP tracking for new session
     */
    resetRTPTracking(): void {
        this.sessionRTP = 0;
        this.totalWagered = 0;
        this.totalReturned = 0;
    }
}

/**
 * Factory for creating realistic betting sessions
 */
export const agLogsFactory = defineag_logsFactory({
    defaultData: async (ctx) => {
        const isWin = Math.random() > 0.5;
        const betAmount = RandomData.generateBetAmount('normal');

        return {
            users: { connect: { id: `user_${ctx.seq}` } },
            game_code: `GAME_${String(ctx.seq).padStart(3, '0')}`,
            round_id: `round_${Date.now()}_${ctx.seq}`,
            currency_code: 'US_USD',
            type: isWin ? 'SETTLED' : 'BET',
            status: 'accept',
            order_no: `order_${Date.now()}_${ctx.seq}`,
            bet_amount: betAmount,
            win_amount: isWin ? betAmount * 2.5 : 0,
            is_end: isWin,
            created_at: DateUtils.randomHistoricalDate(),
            updated_at: new Date()
        };
    }
});

export const casinoLogsFactory = definecasino_logsFactory({
    defaultData: async (ctx) => {
        const isWin = Math.random() > 0.5;
        const betAmount = RandomData.generateBetAmount('normal');
        const winAmount = isWin ? betAmount * 2.5 : 0;

        return {
            users: { connect: { id: `user_${ctx.seq}` } },
            product_code: 1,
            game_type: 'SLOT',
            game_code: `GAME_${String(ctx.seq).padStart(3, '0')}`,
            round_id: `round_${Date.now()}_${ctx.seq}`,
            channel_code: 'WEB',
            action: isWin ? 'settle' : 'bet',
            wager_code: `wager_${Date.now()}_${ctx.seq}`,
            wager_status: isWin ? 'SETTLED' : 'BET',
            wager_type: 'NORMAL',
            currency: 'USD',
            amount: isWin ? winAmount : -betAmount,
            bet_amount: betAmount,
            valid_bet_amount: betAmount,
            prize_amount: winAmount,
            tip_amount: 0,
            settled_at: Math.floor(Date.now() / 1000),
            created_at: Math.floor(Date.now() / 1000),
            updated_at: new Date(),
            payload: {
                gameCode: `GAME_${String(ctx.seq).padStart(3, '0')}`,
                betAmount,
                winAmount,
                currency: 'USD',
                timestamp: Date.now()
            }
        };
    }
});

/**
 * Trait for creating realistic bet patterns
 */
export const createRealisticBetPattern = {
    // High frequency, low amount bets
    slotPlayer: defineag_logsFactory({
        defaultData: async (ctx) => {
            const betAmount = RandomData.generateBetAmount('casual');

            return {
                users: { connect: { id: `slot_player_${ctx.seq}` } },
                game_code: 'SLOT_GAME_001',
                round_id: `slot_round_${Date.now()}_${ctx.seq}`,
                currency_code: 'US_USD',
                type: 'BET',
                status: 'accept',
                order_no: `slot_order_${Date.now()}_${ctx.seq}`,
                bet_amount: betAmount,
                win_amount: 0,
                is_end: false,
                created_at: DateUtils.randomHistoricalDate(),
                updated_at: new Date()
            };
        }
    }),

    // Low frequency, high amount bets
    highRoller: defineag_logsFactory({
        defaultData: async (ctx) => {
            const betAmount = RandomData.generateBetAmount('high_roller');

            return {
                users: { connect: { id: `high_roller_${ctx.seq}` } },
                game_code: 'LIVE_CASINO_001',
                round_id: `hr_round_${Date.now()}_${ctx.seq}`,
                currency_code: 'US_USD',
                type: 'BET',
                status: 'accept',
                order_no: `hr_order_${Date.now()}_${ctx.seq}`,
                bet_amount: betAmount,
                win_amount: 0,
                is_end: false,
                created_at: DateUtils.randomHistoricalDate(),
                updated_at: new Date()
            };
        }
    })
};
