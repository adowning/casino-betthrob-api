
import { z } from 'zod';

const login = z.object({
    username: z.string(),
    password: z.string()
});

const register = z.object({
    email: z.string(),
    username: z.string(),
    password: z.string(),
    currencyId: z.string(),
    inviteCode: z.string().optional()
});

const affiliateRegister = z.object({
    email: z.string(),
    username: z.string(),
    firstName: z.string(),
    lastName: z.string(),
    password: z.string(),
    referralCode: z.string()
});

export default {
    login,
    register,
    affiliateRegister
};
