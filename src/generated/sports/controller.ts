import type { Context } from 'hono';
import { Prisma } from 'src/prisma/client';

// Helper to safely cast validation results - this avoids TypeScript errors with c.req.valid()
const getValidData = (c: Context, type: 'json' | 'param') => {
  // @ts-ignore - The Hono validation is properly set up by middleware, but TypeScript doesn't recognize it
  return c.req.valid(type);
};
import * as service from './service';
/**
 * List all Sports records.
 */
export const listSports = async (c: Context) => {
  
  try {
    const item = await service.findManySports(c); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error list sportsing Sports: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to list Sports` }, 500);
  }
};

/**
 * Create a new Sports.
 */
export const createSports = async (c: Context) => {
  const data = getValidData(c, 'json');
  try {
    const item = await service.createSports(c, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 201);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error create sportsing Sports: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to create Sports` }, 500);
  }
};

/**
 * Get a Sports by ID.
 */
export const getSportsById = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.findSportsById(c, id); // Pass context first, then other args
    
    if (!item) {
      return c.json({ error: 'Sports not found' }, 404);
    }
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error get sports by iding Sports ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'Sports not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error get sports by iding Sports ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to get Sports` }, 500);
  }
};

/**
 * Update a Sports by ID.
 */
export const updateSports = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  const data = getValidData(c, 'json');
  try {
    const item = await service.updateSports(c, id, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error update sportsing Sports ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'Sports not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error update sportsing Sports ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to update Sports` }, 500);
  }
};

/**
 * Delete a Sports by ID.
 */
export const deleteSports = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.deleteSports(c, id); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error delete sportsing Sports ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'Sports not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error delete sportsing Sports ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to delete Sports` }, 500);
  }
};
