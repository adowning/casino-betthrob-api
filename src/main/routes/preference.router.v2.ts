
import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';

// auth
import authV2 from '@middlewares/auth.v2';

// zod
import VSchema from '@main/validators/preference.zod';

// controller
import { getPreference, updatePreference } from '@main/controllers/preference.controller.v2';

const preference = new Hono();

preference.use('*', authV2);

preference.get('/', getPreference);
preference.patch('/', zValidator('json', VSchema.updatePreference), updatePreference);

export default preference;
