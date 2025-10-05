
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { vip_cashbacks as VipCashbacksType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createVipCashbacksSchema, updateVipCashbacksSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateVipCashbacksInput = z.infer<typeof createVipCashbacksSchema>;
type UpdateVipCashbacksInput = z.infer<typeof updateVipCashbacksSchema>;

/**
 * Helper function to extract Prisma client from context with error handling
 */
const getPrismaClient = (c: Context): PrismaClient => {
  const prisma = c.get('prisma');
  if (!prisma) {
    throw new Error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
  }
  return prisma;
};

/**
 * Finds multiple VipCashbacks records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of VipCashbacks records.
 */
export const findManyVipCashbacks = async (c: Context): Promise<VipCashbacksType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_cashbacks.findMany();
  } catch (error) {
    console.error('Error fetching VipCashbackss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch VipCashbackss');
  }
};

/**
 * Creates a new VipCashbacks record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new VipCashbacks.
 * @returns A promise resolving to the created VipCashbacks record.
 */
export const createVipCashbacks = async (
  c: Context, 
  data: CreateVipCashbacksInput
): Promise<VipCashbacksType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.vip_cashbacks.create({ data });
  } catch (error) {
    console.error('Error creating VipCashbacks:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create VipCashbacks');
  }
};

/**
 * Finds a single VipCashbacks record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipCashbacks to find.
 * @returns A promise resolving to the VipCashbacks record or null if not found.
 */
export const findVipCashbacksById = async (
  c: Context, 
  id: string
): Promise<VipCashbacksType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_cashbacks.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching VipCashbacks by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch VipCashbacks by ID');
  }
};

/**
 * Updates a VipCashbacks record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipCashbacks to update.
 * @param data The data to update the VipCashbacks with.
 * @returns A promise resolving to the updated VipCashbacks record.
 */
export const updateVipCashbacks = async (
  c: Context, 
  id: string, 
  data: UpdateVipCashbacksInput
): Promise<VipCashbacksType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.vip_cashbacks.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating VipCashbacks ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update VipCashbacks');
  }
};

/**
 * Deletes a VipCashbacks record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipCashbacks to delete.
 * @returns A promise resolving to the deleted VipCashbacks record.
 */
export const deleteVipCashbacks = async (
  c: Context, 
  id: string
): Promise<VipCashbacksType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_cashbacks.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting VipCashbacks ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete VipCashbacks');
  }
};
