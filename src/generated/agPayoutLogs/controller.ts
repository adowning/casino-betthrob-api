import type { Context } from 'hono';
import { Prisma } from 'src/prisma/client';

// Helper to safely cast validation results - this avoids TypeScript errors with c.req.valid()
const getValidData = (c: Context, type: 'json' | 'param') => {
  // @ts-ignore - The Hono validation is properly set up by middleware, but TypeScript doesn't recognize it
  return c.req.valid(type);
};
import * as service from './service';
/**
 * List all AgPayoutLogs records.
 */
export const listAgPayoutLogs = async (c: Context) => {
  
  try {
    const item = await service.findManyAgPayoutLogs(c); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error list ag payout logsing AgPayoutLogs: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to list AgPayoutLogs` }, 500);
  }
};

/**
 * Create a new AgPayoutLogs.
 */
export const createAgPayoutLogs = async (c: Context) => {
  const data = getValidData(c, 'json');
  try {
    const item = await service.createAgPayoutLogs(c, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 201);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error create ag payout logsing AgPayoutLogs: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to create AgPayoutLogs` }, 500);
  }
};

/**
 * Get a AgPayoutLogs by ID.
 */
export const getAgPayoutLogsById = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.findAgPayoutLogsById(c, id); // Pass context first, then other args
    
    if (!item) {
      return c.json({ error: 'AgPayoutLogs not found' }, 404);
    }
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error get ag payout logs by iding AgPayoutLogs ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'AgPayoutLogs not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error get ag payout logs by iding AgPayoutLogs ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to get AgPayoutLogs` }, 500);
  }
};

/**
 * Update a AgPayoutLogs by ID.
 */
export const updateAgPayoutLogs = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  const data = getValidData(c, 'json');
  try {
    const item = await service.updateAgPayoutLogs(c, id, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error update ag payout logsing AgPayoutLogs ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'AgPayoutLogs not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error update ag payout logsing AgPayoutLogs ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to update AgPayoutLogs` }, 500);
  }
};

/**
 * Delete a AgPayoutLogs by ID.
 */
export const deleteAgPayoutLogs = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.deleteAgPayoutLogs(c, id); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error delete ag payout logsing AgPayoutLogs ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'AgPayoutLogs not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error delete ag payout logsing AgPayoutLogs ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to delete AgPayoutLogs` }, 500);
  }
};
