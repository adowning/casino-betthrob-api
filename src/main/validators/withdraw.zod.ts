
import { z } from 'zod';

const createWithdraw = z.object({
    amount: z.number(),
    currency: z.string(),
    payoutType: z.string(),
    data: z.object({})
});

const approveWithdraw = z.object({
    id: z.string()
});

const declineWithdraw = z.object({
    id: z.string(),
    description: z.string()
});

const getWithdraws = z.object({
    status: z.string().optional(),
    username: z.string().optional(),
    currentPage: z.number(),
    rowsPerPage: z.number(),
    isAll: z.boolean().optional(),
    date: z.object({
        start: z.string(),
        end: z.string()
    }).optional()
});

const getWithdrawItem = z.object({
    userId: z.string(),
    orderId: z.string(),
    payoutType: z.string()
});

const adminWithdraw = z.object({
    userId: z.string(),
    amount: z.number().min(0),
    comment: z.string()
});

export default {
    createWithdraw,
    getWithdraws,
    approveWithdraw,
    declineWithdraw,
    getWithdrawItem,
    adminWithdraw
};
