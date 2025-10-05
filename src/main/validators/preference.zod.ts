
import { z } from 'zod';

const updatePreference = z.object({
    language: z.string().optional(),
    theme: z.string().optional(),
    hideUsername: z.boolean().optional(),
    maxBetAlert: z.boolean().optional(),
    depositEmailNotify: z.boolean().optional(),
    withdrawEmailNotify: z.boolean().optional(),
    marketingEmailNotify: z.boolean().optional()
});

export default {
    updatePreference
};
