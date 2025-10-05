import type { Context } from 'hono';
import { Prisma } from 'src/prisma/client';

// Helper to safely cast validation results - this avoids TypeScript errors with c.req.valid()
const getValidData = (c: Context, type: 'json' | 'param') => {
  // @ts-ignore - The Hono validation is properly set up by middleware, but TypeScript doesn't recognize it
  return c.req.valid(type);
};
import * as service from './service';
/**
 * List all Preferences records.
 */
export const listPreferences = async (c: Context) => {
  
  try {
    const item = await service.findManyPreferences(c); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error list preferencesing Preferences: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to list Preferences` }, 500);
  }
};

/**
 * Create a new Preferences.
 */
export const createPreferences = async (c: Context) => {
  const data = getValidData(c, 'json');
  try {
    const item = await service.createPreferences(c, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 201);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error create preferencesing Preferences: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to create Preferences` }, 500);
  }
};

/**
 * Get a Preferences by ID.
 */
export const getPreferencesById = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.findPreferencesById(c, id); // Pass context first, then other args
    
    if (!item) {
      return c.json({ error: 'Preferences not found' }, 404);
    }
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error get preferences by iding Preferences ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'Preferences not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error get preferences by iding Preferences ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to get Preferences` }, 500);
  }
};

/**
 * Update a Preferences by ID.
 */
export const updatePreferences = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  const data = getValidData(c, 'json');
  try {
    const item = await service.updatePreferences(c, id, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error update preferencesing Preferences ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'Preferences not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error update preferencesing Preferences ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to update Preferences` }, 500);
  }
};

/**
 * Delete a Preferences by ID.
 */
export const deletePreferences = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.deletePreferences(c, id); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error delete preferencesing Preferences ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'Preferences not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error delete preferencesing Preferences ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to delete Preferences` }, 500);
  }
};
