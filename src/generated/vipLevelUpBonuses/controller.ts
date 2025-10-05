import type { Context } from 'hono';
import { Prisma } from 'src/prisma/client';

// Helper to safely cast validation results - this avoids TypeScript errors with c.req.valid()
const getValidData = (c: Context, type: 'json' | 'param') => {
  // @ts-ignore - The Hono validation is properly set up by middleware, but TypeScript doesn't recognize it
  return c.req.valid(type);
};
import * as service from './service';
/**
 * List all VipLevelUpBonuses records.
 */
export const listVipLevelUpBonuses = async (c: Context) => {
  
  try {
    const item = await service.findManyVipLevelUpBonuses(c); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error list vip level up bonusesing VipLevelUpBonuses: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to list VipLevelUpBonuses` }, 500);
  }
};

/**
 * Create a new VipLevelUpBonuses.
 */
export const createVipLevelUpBonuses = async (c: Context) => {
  const data = getValidData(c, 'json');
  try {
    const item = await service.createVipLevelUpBonuses(c, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 201);
  } catch (error: unknown) {
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error create vip level up bonusesing VipLevelUpBonuses: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to create VipLevelUpBonuses` }, 500);
  }
};

/**
 * Get a VipLevelUpBonuses by ID.
 */
export const getVipLevelUpBonusesById = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.findVipLevelUpBonusesById(c, id); // Pass context first, then other args
    
    if (!item) {
      return c.json({ error: 'VipLevelUpBonuses not found' }, 404);
    }
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error get vip level up bonuses by iding VipLevelUpBonuses ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'VipLevelUpBonuses not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error get vip level up bonuses by iding VipLevelUpBonuses ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to get VipLevelUpBonuses` }, 500);
  }
};

/**
 * Update a VipLevelUpBonuses by ID.
 */
export const updateVipLevelUpBonuses = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  const data = getValidData(c, 'json');
  try {
    const item = await service.updateVipLevelUpBonuses(c, id, data); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error update vip level up bonusesing VipLevelUpBonuses ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'VipLevelUpBonuses not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error update vip level up bonusesing VipLevelUpBonuses ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to update VipLevelUpBonuses` }, 500);
  }
};

/**
 * Delete a VipLevelUpBonuses by ID.
 */
export const deleteVipLevelUpBonuses = async (c: Context) => {
  const { id } = getValidData(c, 'param');
  try {
    const item = await service.deleteVipLevelUpBonuses(c, id); // Pass context first, then other args
    
    // Always return status code explicitly for better type matching with openapi()
    return c.json(item, 200);
  } catch (error: unknown) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      // Use the specific ID in the error message if available
      const message = `Error delete vip level up bonusesing VipLevelUpBonuses ${id}: Record not found`;
      console.error(message, error);
      return c.json({ error: 'VipLevelUpBonuses not found' }, 404);
    }
    // Check for Prisma client not found in context
    if (error instanceof Error && error.message.includes('Prisma client not found in context')) {
      console.error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
      return c.json({ error: 'Database connection error. Please try again later.' }, 500);
    }
    
    // Generic error handling for other cases
    const message = `Error delete vip level up bonusesing VipLevelUpBonuses ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    console.error(message, error); // Log the detailed error
    return c.json({ error: `Failed to delete VipLevelUpBonuses` }, 500);
  }
};
