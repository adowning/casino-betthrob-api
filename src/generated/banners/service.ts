
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { banners as BannersType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createBannersSchema, updateBannersSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateBannersInput = z.infer<typeof createBannersSchema>;
type UpdateBannersInput = z.infer<typeof updateBannersSchema>;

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
 * Finds multiple Banners records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Banners records.
 */
export const findManyBanners = async (c: Context): Promise<BannersType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.banners.findMany();
  } catch (error) {
    console.error('Error fetching Bannerss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Bannerss');
  }
};

/**
 * Creates a new Banners record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Banners.
 * @returns A promise resolving to the created Banners record.
 */
export const createBanners = async (
  c: Context, 
  data: CreateBannersInput
): Promise<BannersType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.banners.create({ data });
  } catch (error) {
    console.error('Error creating Banners:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Banners');
  }
};

/**
 * Finds a single Banners record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Banners to find.
 * @returns A promise resolving to the Banners record or null if not found.
 */
export const findBannersById = async (
  c: Context, 
  id: string
): Promise<BannersType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.banners.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Banners by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Banners by ID');
  }
};

/**
 * Updates a Banners record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Banners to update.
 * @param data The data to update the Banners with.
 * @returns A promise resolving to the updated Banners record.
 */
export const updateBanners = async (
  c: Context, 
  id: string, 
  data: UpdateBannersInput
): Promise<BannersType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.banners.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Banners ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Banners');
  }
};

/**
 * Deletes a Banners record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Banners to delete.
 * @returns A promise resolving to the deleted Banners record.
 */
export const deleteBanners = async (
  c: Context, 
  id: string
): Promise<BannersType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.banners.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Banners ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Banners');
  }
};
