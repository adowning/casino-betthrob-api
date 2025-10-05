
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { vip_spin_rewards as VipSpinRewardsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createVipSpinRewardsSchema, updateVipSpinRewardsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateVipSpinRewardsInput = z.infer<typeof createVipSpinRewardsSchema>;
type UpdateVipSpinRewardsInput = z.infer<typeof updateVipSpinRewardsSchema>;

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
 * Finds multiple VipSpinRewards records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of VipSpinRewards records.
 */
export const findManyVipSpinRewards = async (c: Context): Promise<VipSpinRewardsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_spin_rewards.findMany();
  } catch (error) {
    console.error('Error fetching VipSpinRewardss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch VipSpinRewardss');
  }
};

/**
 * Creates a new VipSpinRewards record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new VipSpinRewards.
 * @returns A promise resolving to the created VipSpinRewards record.
 */
export const createVipSpinRewards = async (
  c: Context, 
  data: CreateVipSpinRewardsInput
): Promise<VipSpinRewardsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.vip_spin_rewards.create({ data });
  } catch (error) {
    console.error('Error creating VipSpinRewards:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create VipSpinRewards');
  }
};

/**
 * Finds a single VipSpinRewards record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipSpinRewards to find.
 * @returns A promise resolving to the VipSpinRewards record or null if not found.
 */
export const findVipSpinRewardsById = async (
  c: Context, 
  id: string
): Promise<VipSpinRewardsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_spin_rewards.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching VipSpinRewards by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch VipSpinRewards by ID');
  }
};

/**
 * Updates a VipSpinRewards record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipSpinRewards to update.
 * @param data The data to update the VipSpinRewards with.
 * @returns A promise resolving to the updated VipSpinRewards record.
 */
export const updateVipSpinRewards = async (
  c: Context, 
  id: string, 
  data: UpdateVipSpinRewardsInput
): Promise<VipSpinRewardsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.vip_spin_rewards.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating VipSpinRewards ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update VipSpinRewards');
  }
};

/**
 * Deletes a VipSpinRewards record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipSpinRewards to delete.
 * @returns A promise resolving to the deleted VipSpinRewards record.
 */
export const deleteVipSpinRewards = async (
  c: Context, 
  id: string
): Promise<VipSpinRewardsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_spin_rewards.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting VipSpinRewards ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete VipSpinRewards');
  }
};
