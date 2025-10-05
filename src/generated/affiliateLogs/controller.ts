import type { Context } from 'hono';
import { Prisma } from 'src/prisma/client';

// Helper to safely cast validation results - this avoids TypeScript errors with c.req.valid()
const getValidData = (c: Context, type: 'json' | 'param') => {
  // @ts-ignore - The Hono validation is properly set up by middleware, but TypeScript doesn't recognize it
  return c.req.valid(type);
};
import * as service from './service';
/**
 * List all AffiliateLogs records.
 */
export const listAffiliateLogs = async (c: Context) => {
  
  try {
    const item = await service.findManyAffiliateLogs(c); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error list affiliate logsing AffiliateLogs: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to list AffiliateLogs` }, 500);
  }
};

/**
 * Create a new AffiliateLogs.
 */
export const createAffiliateLogs = async (c: Context) => {
  const data = getValidData(c, 'json');
  try {
    const item = await service.createAffiliateLogs(c, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 201);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error create affiliate logsing AffiliateLogs: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to create AffiliateLogs` }, 500);
  }
};

/**
 * Get a AffiliateLogs by ID.
 */
export const getAffiliateLogsById = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.findAffiliateLogsById(c, id); // Pass context first, then other args
    
    if (!item) {
      return c.json({ error: 'AffiliateLogs not found' }, 404);
    }
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error get affiliate logs by iding AffiliateLogs ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'AffiliateLogs not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error get affiliate logs by iding AffiliateLogs ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to get AffiliateLogs` }, 500);
  }
};

/**
 * Update a AffiliateLogs by ID.
 */
export const updateAffiliateLogs = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  const data = getValidData(c, 'json');
  try {
    const item = await service.updateAffiliateLogs(c, id, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error update affiliate logsing AffiliateLogs ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'AffiliateLogs not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error update affiliate logsing AffiliateLogs ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to update AffiliateLogs` }, 500);
  }
};

/**
 * Delete a AffiliateLogs by ID.
 */
export const deleteAffiliateLogs = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.deleteAffiliateLogs(c, id); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error delete affiliate logsing AffiliateLogs ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'AffiliateLogs not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error delete affiliate logsing AffiliateLogs ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to delete AffiliateLogs` }, 500);
  }
};
