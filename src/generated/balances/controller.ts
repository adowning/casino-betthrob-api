import type { Context } from 'hono';
import { Prisma } from 'src/prisma/client';

// Helper to safely cast validation results - this avoids TypeScript errors with c.req.valid()
const getValidData = (c: Context, type: 'json' | 'param') => {
  // @ts-ignore - The Hono validation is properly set up by middleware, but TypeScript doesn't recognize it
  return c.req.valid(type);
};
import * as service from './service';
/**
 * List all Balances records.
 */
export const listBalances = async (c: Context) => {
  
  try {
    const item = await service.findManyBalances(c); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error list balancesing Balances: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to list Balances` }, 500);
  }
};

/**
 * Create a new Balances.
 */
export const createBalances = async (c: Context) => {
  const data = getValidData(c, 'json');
  try {
    const item = await service.createBalances(c, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 201);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error create balancesing Balances: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to create Balances` }, 500);
  }
};

/**
 * Get a Balances by ID.
 */
export const getBalancesById = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.findBalancesById(c, id); // Pass context first, then other args
    
    if (!item) {
      return c.json({ error: 'Balances not found' }, 404);
    }
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error get balances by iding Balances ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'Balances not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error get balances by iding Balances ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to get Balances` }, 500);
  }
};

/**
 * Update a Balances by ID.
 */
export const updateBalances = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  const data = getValidData(c, 'json');
  try {
    const item = await service.updateBalances(c, id, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error update balancesing Balances ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'Balances not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error update balancesing Balances ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to update Balances` }, 500);
  }
};

/**
 * Delete a Balances by ID.
 */
export const deleteBalances = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.deleteBalances(c, id); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error delete balancesing Balances ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'Balances not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error delete balancesing Balances ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to delete Balances` }, 500);
  }
};
