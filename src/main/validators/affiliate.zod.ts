
import { z } from 'zod';

const username = z.object({
    username: z.string()
});

const affiliateId = z.object({
    affiliateId: z.string()
});

const updatePassword = z.object({
    oldPassword: z.string(),
    newPassword: z.string()
});

const updateAffiliate = z.object({
    username: z.string(),
    email: z.string().email(),
    firstName: z.string(),
    lastName: z.string()
});

export default {
    username,
    affiliateId,
    updateAffiliate,
    updatePassword
};
