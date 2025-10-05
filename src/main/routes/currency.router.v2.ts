
import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';

// auth
import authV2 from '@middlewares/auth.v2';

// zod
import VSchema from '@main/validators/currency.zod';

// controller
import {
    createCurrency,
    deleteCurrency,
    getCurrencies,
    getCurrency,
    getEnableCurrencies,
    updateCurrency
} from '@main/controllers/currency.controller.v2';

const currency = new Hono();

currency.use('/*', authV2);

currency.get('/', getCurrencies);
currency.post('/', zValidator('json', VSchema.createCurrency), createCurrency);
currency.get('/list', getEnableCurrencies);

currency.get('/:currencyId', zValidator('param', VSchema.currencyId), getCurrency);
currency.patch('/:currencyId', zValidator('param', VSchema.currencyId), zValidator('json', VSchema.updateCurrency), updateCurrency);
currency.delete('/:currencyId', zValidator('param', VSchema.currencyId), deleteCurrency);

export default currency;
