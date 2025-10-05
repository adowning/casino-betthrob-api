import type { Context } from 'hono';
import { Prisma } from 'src/prisma/client';

// Helper to safely cast validation results - this avoids TypeScript errors with c.req.valid()
const getValidData = (c: Context, type: 'json' | 'param') => {
  // @ts-ignore - The Hono validation is properly set up by middleware, but TypeScript doesn't recognize it
  return c.req.valid(type);
};
import * as service from './service';
/**
 * List all NowpayCurrencies records.
 */
export const listNowpayCurrencies = async (c: Context) => {
  
  try {
    const item = await service.findManyNowpayCurrencies(c); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error list nowpay currenciesing NowpayCurrencies: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to list NowpayCurrencies` }, 500);
  }
};

/**
 * Create a new NowpayCurrencies.
 */
export const createNowpayCurrencies = async (c: Context) => {
  const data = getValidData(c, 'json');
  try {
    const item = await service.createNowpayCurrencies(c, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 201);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error create nowpay currenciesing NowpayCurrencies: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to create NowpayCurrencies` }, 500);
  }
};

/**
 * Get a NowpayCurrencies by ID.
 */
export const getNowpayCurrenciesById = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.findNowpayCurrenciesById(c, id); // Pass context first, then other args
    
    if (!item) {
      return c.json({ error: 'NowpayCurrencies not found' }, 404);
    }
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error get nowpay currencies by iding NowpayCurrencies ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'NowpayCurrencies not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error get nowpay currencies by iding NowpayCurrencies ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to get NowpayCurrencies` }, 500);
  }
};

/**
 * Update a NowpayCurrencies by ID.
 */
export const updateNowpayCurrencies = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  const data = getValidData(c, 'json');
  try {
    const item = await service.updateNowpayCurrencies(c, id, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error update nowpay currenciesing NowpayCurrencies ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'NowpayCurrencies not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error update nowpay currenciesing NowpayCurrencies ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to update NowpayCurrencies` }, 500);
  }
};

/**
 * Delete a NowpayCurrencies by ID.
 */
export const deleteNowpayCurrencies = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.deleteNowpayCurrencies(c, id); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error delete nowpay currenciesing NowpayCurrencies ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'NowpayCurrencies not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error delete nowpay currenciesing NowpayCurrencies ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to delete NowpayCurrencies` }, 500);
  }
};
