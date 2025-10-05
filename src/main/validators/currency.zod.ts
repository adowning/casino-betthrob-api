
import { z } from 'zod';

const currencyId = z.object({
    currencyId: z.string()
});

const updateCurrency = z.object({
    name: z.string().optional(),
    status: z.boolean().optional(),
    icon: z.string().optional()
});

const createCurrency = z.object({
    name: z.string(),
    status: z.boolean().optional(),
    icon: z.string()
});

export default {
    currencyId,
    createCurrency,
    updateCurrency
};
