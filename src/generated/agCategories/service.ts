
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { ag_categories as AgCategoriesType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createAgCategoriesSchema, updateAgCategoriesSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateAgCategoriesInput = z.infer<typeof createAgCategoriesSchema>;
type UpdateAgCategoriesInput = z.infer<typeof updateAgCategoriesSchema>;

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
 * Finds multiple AgCategories records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of AgCategories records.
 */
export const findManyAgCategories = async (c: Context): Promise<AgCategoriesType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.ag_categories.findMany();
  } catch (error) {
    console.error('Error fetching AgCategoriess:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch AgCategoriess');
  }
};

/**
 * Creates a new AgCategories record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new AgCategories.
 * @returns A promise resolving to the created AgCategories record.
 */
export const createAgCategories = async (
  c: Context, 
  data: CreateAgCategoriesInput
): Promise<AgCategoriesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.ag_categories.create({ data });
  } catch (error) {
    console.error('Error creating AgCategories:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create AgCategories');
  }
};

/**
 * Finds a single AgCategories record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AgCategories to find.
 * @returns A promise resolving to the AgCategories record or null if not found.
 */
export const findAgCategoriesById = async (
  c: Context, 
  id: string
): Promise<AgCategoriesType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.ag_categories.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching AgCategories by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch AgCategories by ID');
  }
};

/**
 * Updates a AgCategories record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AgCategories to update.
 * @param data The data to update the AgCategories with.
 * @returns A promise resolving to the updated AgCategories record.
 */
export const updateAgCategories = async (
  c: Context, 
  id: string, 
  data: UpdateAgCategoriesInput
): Promise<AgCategoriesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.ag_categories.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating AgCategories ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update AgCategories');
  }
};

/**
 * Deletes a AgCategories record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AgCategories to delete.
 * @returns A promise resolving to the deleted AgCategories record.
 */
export const deleteAgCategories = async (
  c: Context, 
  id: string
): Promise<AgCategoriesType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.ag_categories.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting AgCategories ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete AgCategories');
  }
};
