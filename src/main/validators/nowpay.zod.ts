
import { z } from 'zod';

const getNowpayCurrency = z.object({
    status: z.boolean().optional(),
    hasBalance: z.boolean().optional(),
    isAll: z.boolean(),
    currentPage: z.number(),
    rowsPerPage: z.number()
});

const updateCurrency = z.object({
    status: z.boolean().optional(),
    rate_code: z.boolean().optional()
});

const getＷithdrawＣurrency = z.object({
    withdrawAmount: z.number(),
    currencyCode: z.string()
});

const nowpayId = z.object({
    nowpayId: z.string()
});

const currencyId = z.object({
    currencyId: z.string()
});

const updateＣurrency = z.object({
    status: z.boolean().optional(),
    common: z.boolean().optional()
});

export default {
    nowpayId,
    currencyId,
    getNowpayCurrency,
    updateCurrency,
    getＷithdrawＣurrency,
    updateＣurrency
};
