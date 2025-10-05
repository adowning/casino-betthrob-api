
import { z } from 'zod';

const gsDeposit = z.object({
    amount: z.number().min(1)
});

export default {
    gsDeposit
};
