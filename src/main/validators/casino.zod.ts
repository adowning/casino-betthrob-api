
import { z } from 'zod';

const launchGame = z.object({
    language: z.string().optional(),
    currency: z.string(),
    gameCode: z.string(),
    productCode: z.number(),
    gameType: z.string()
});

const agLaunchGame = z.object({
    gameCode: z.string()
});

const getActiveProviders = z.object({
    gameType: z.string()
});

const games = z.object({
    productIds: z.array(z.any()),
    gameType: z.string(),
    currentPage: z.number(),
    perPage: z.number()
});

const agGames = z.object({
    categoryCodes: z.array(z.any()).optional(),
    currentPage: z.number(),
    perPage: z.number()
});

const gameCode = z.object({
    gameCode: z.string()
});

const gameId = z.object({
    gameId: z.string()
});

const gameList = z.object({
    productCode: z.string(),
    currentPage: z.number(),
    perPage: z.number()
});

const updateGame = z.object({
    provider: z.string(),
    state: z.boolean().optional(),
    order: z.number().optional(),
    recommend: z.boolean().optional()
});

export default {
    launchGame,
    getActiveProviders,
    games,
    gameList,
    updateGame,
    agGames,
    gameCode,
    agLaunchGame,
    gameId
};
