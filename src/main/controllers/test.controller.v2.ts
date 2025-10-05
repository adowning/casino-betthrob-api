
import { Context } from 'hono';
import testService from '@main/services/test.service.v2';

export const createSpins = async (c: Context) => {
    const { numSpins } = await c.req.json();
    const results = testService.createSpins(numSpins);
    return c.json(results);
};

export const getSpins = async (c: Context) => {
    const results = testService.getSpins();
    return c.json(results);
};
