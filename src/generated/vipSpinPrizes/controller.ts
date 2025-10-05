import type { Context } from 'hono';
import { Prisma } from 'src/prisma/client';

// Helper to safely cast validation results - this avoids TypeScript errors with c.req.valid()
const getValidData = (c: Context, type: 'json' | 'param') => {
  // @ts-ignore - The Hono validation is properly set up by middleware, but TypeScript doesn't recognize it
  return c.req.valid(type);
};
import * as service from './service';
/**
 * List all VipSpinPrizes records.
 */
export const listVipSpinPrizes = async (c: Context) => {
  
  try {
    const item = await service.findManyVipSpinPrizes(c); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error list vip spin prizesing VipSpinPrizes: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to list VipSpinPrizes` }, 500);
  }
};

/**
 * Create a new VipSpinPrizes.
 */
export const createVipSpinPrizes = async (c: Context) => {
  const data = getValidData(c, 'json');
  try {
    const item = await service.createVipSpinPrizes(c, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 201);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error create vip spin prizesing VipSpinPrizes: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to create VipSpinPrizes` }, 500);
  }
};

/**
 * Get a VipSpinPrizes by ID.
 */
export const getVipSpinPrizesById = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.findVipSpinPrizesById(c, id); // Pass context first, then other args
    
    if (!item) {
      return c.json({ error: 'VipSpinPrizes not found' }, 404);
    }
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error get vip spin prizes by iding VipSpinPrizes ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'VipSpinPrizes not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error get vip spin prizes by iding VipSpinPrizes ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to get VipSpinPrizes` }, 500);
  }
};

/**
 * Update a VipSpinPrizes by ID.
 */
export const updateVipSpinPrizes = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  const data = getValidData(c, 'json');
  try {
    const item = await service.updateVipSpinPrizes(c, id, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error update vip spin prizesing VipSpinPrizes ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'VipSpinPrizes not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error update vip spin prizesing VipSpinPrizes ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to update VipSpinPrizes` }, 500);
  }
};

/**
 * Delete a VipSpinPrizes by ID.
 */
export const deleteVipSpinPrizes = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.deleteVipSpinPrizes(c, id); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error delete vip spin prizesing VipSpinPrizes ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'VipSpinPrizes not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error delete vip spin prizesing VipSpinPrizes ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to delete VipSpinPrizes` }, 500);
  }
};
