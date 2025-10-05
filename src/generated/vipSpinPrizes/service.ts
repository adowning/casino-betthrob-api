
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { vip_spin_prizes as VipSpinPrizesType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createVipSpinPrizesSchema, updateVipSpinPrizesSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateVipSpinPrizesInput = z.infer<typeof createVipSpinPrizesSchema>;
type UpdateVipSpinPrizesInput = z.infer<typeof updateVipSpinPrizesSchema>;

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
 * Finds multiple VipSpinPrizes records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of VipSpinPrizes records.
 */
export const findManyVipSpinPrizes = async (c: Context): Promise<VipSpinPrizesType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_spin_prizes.findMany();
  } catch (error) {
    console.error('Error fetching VipSpinPrizess:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch VipSpinPrizess');
  }
};

/**
 * Creates a new VipSpinPrizes record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new VipSpinPrizes.
 * @returns A promise resolving to the created VipSpinPrizes record.
 */
export const createVipSpinPrizes = async (
  c: Context, 
  data: CreateVipSpinPrizesInput
): Promise<VipSpinPrizesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.vip_spin_prizes.create({ data });
  } catch (error) {
    console.error('Error creating VipSpinPrizes:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create VipSpinPrizes');
  }
};

/**
 * Finds a single VipSpinPrizes record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipSpinPrizes to find.
 * @returns A promise resolving to the VipSpinPrizes record or null if not found.
 */
export const findVipSpinPrizesById = async (
  c: Context, 
  id: string
): Promise<VipSpinPrizesType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_spin_prizes.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching VipSpinPrizes by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch VipSpinPrizes by ID');
  }
};

/**
 * Updates a VipSpinPrizes record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipSpinPrizes to update.
 * @param data The data to update the VipSpinPrizes with.
 * @returns A promise resolving to the updated VipSpinPrizes record.
 */
export const updateVipSpinPrizes = async (
  c: Context, 
  id: string, 
  data: UpdateVipSpinPrizesInput
): Promise<VipSpinPrizesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.vip_spin_prizes.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating VipSpinPrizes ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update VipSpinPrizes');
  }
};

/**
 * Deletes a VipSpinPrizes record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipSpinPrizes to delete.
 * @returns A promise resolving to the deleted VipSpinPrizes record.
 */
export const deleteVipSpinPrizes = async (
  c: Context, 
  id: string
): Promise<VipSpinPrizesType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_spin_prizes.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting VipSpinPrizes ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete VipSpinPrizes');
  }
};
