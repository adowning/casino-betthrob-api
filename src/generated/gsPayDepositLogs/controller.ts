import type { Context } from 'hono';
import { Prisma } from 'src/prisma/client';

// Helper to safely cast validation results - this avoids TypeScript errors with c.req.valid()
const getValidData = (c: Context, type: 'json' | 'param') => {
  // @ts-ignore - The Hono validation is properly set up by middleware, but TypeScript doesn't recognize it
  return c.req.valid(type);
};
import * as service from './service';
/**
 * List all GsPayDepositLogs records.
 */
export const listGsPayDepositLogs = async (c: Context) => {
  
  try {
    const item = await service.findManyGsPayDepositLogs(c); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error list gs pay deposit logsing GsPayDepositLogs: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to list GsPayDepositLogs` }, 500);
  }
};

/**
 * Create a new GsPayDepositLogs.
 */
export const createGsPayDepositLogs = async (c: Context) => {
  const data = getValidData(c, 'json');
  try {
    const item = await service.createGsPayDepositLogs(c, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 201);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error create gs pay deposit logsing GsPayDepositLogs: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to create GsPayDepositLogs` }, 500);
  }
};

/**
 * Get a GsPayDepositLogs by ID.
 */
export const getGsPayDepositLogsById = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.findGsPayDepositLogsById(c, id); // Pass context first, then other args
    
    if (!item) {
      return c.json({ error: 'GsPayDepositLogs not found' }, 404);
    }
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error get gs pay deposit logs by iding GsPayDepositLogs ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'GsPayDepositLogs not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error get gs pay deposit logs by iding GsPayDepositLogs ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to get GsPayDepositLogs` }, 500);
  }
};

/**
 * Update a GsPayDepositLogs by ID.
 */
export const updateGsPayDepositLogs = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  const data = getValidData(c, 'json');
  try {
    const item = await service.updateGsPayDepositLogs(c, id, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error update gs pay deposit logsing GsPayDepositLogs ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'GsPayDepositLogs not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error update gs pay deposit logsing GsPayDepositLogs ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to update GsPayDepositLogs` }, 500);
  }
};

/**
 * Delete a GsPayDepositLogs by ID.
 */
export const deleteGsPayDepositLogs = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.deleteGsPayDepositLogs(c, id); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error delete gs pay deposit logsing GsPayDepositLogs ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'GsPayDepositLogs not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error delete gs pay deposit logsing GsPayDepositLogs ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to delete GsPayDepositLogs` }, 500);
  }
};
