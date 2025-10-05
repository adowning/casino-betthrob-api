
import { z } from 'zod';

const username = z.object({
    username: z.string()
});

const currencyId = z.object({
    currencyId: z.string()
});

const bonusId = z.object({
    bonusId: z.string()
});

const updatePassword = z.object({
    oldPassword: z.string(),
    newPassword: z.string()
});

const createKyc = z.object({
    type: z.string(),
    countryCode: z.string(),
    country: z.string()
});

const getPayments = z.object({
    status: z.string(),
    currentPage: z.number(),
    rowsPerPage: z.number(),
    date: z.object({
        start: z.string(),
        end: z.string()
    }).optional()
});

const getBonus = z.object({
    status: z.string(),
    currentPage: z.number(),
    rowsPerPage: z.number(),
    date: z.object({
        start: z.string(),
        end: z.string()
    }).optional()
});

const getTransaction = z.object({
    type: z.string(),
    currentPage: z.number(),
    rowsPerPage: z.number(),
    date: z.object({
        start: z.string(),
        end: z.string()
    }).optional()
});

export default {
    username,
    currencyId,
    bonusId,
    updatePassword,
    createKyc,
    getBonus,
    getPayments,
    getTransaction
};
