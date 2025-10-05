
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { providers as ProvidersType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createProvidersSchema, updateProvidersSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateProvidersInput = z.infer<typeof createProvidersSchema>;
type UpdateProvidersInput = z.infer<typeof updateProvidersSchema>;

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
 * Finds multiple Providers records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Providers records.
 */
export const findManyProviders = async (c: Context): Promise<ProvidersType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.providers.findMany();
  } catch (error) {
    console.error('Error fetching Providerss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Providerss');
  }
};

/**
 * Creates a new Providers record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Providers.
 * @returns A promise resolving to the created Providers record.
 */
export const createProviders = async (
  c: Context, 
  data: CreateProvidersInput
): Promise<ProvidersType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.providers.create({ data });
  } catch (error) {
    console.error('Error creating Providers:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Providers');
  }
};

/**
 * Finds a single Providers record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Providers to find.
 * @returns A promise resolving to the Providers record or null if not found.
 */
export const findProvidersById = async (
  c: Context, 
  id: string
): Promise<ProvidersType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.providers.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Providers by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Providers by ID');
  }
};

/**
 * Updates a Providers record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Providers to update.
 * @param data The data to update the Providers with.
 * @returns A promise resolving to the updated Providers record.
 */
export const updateProviders = async (
  c: Context, 
  id: string, 
  data: UpdateProvidersInput
): Promise<ProvidersType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.providers.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Providers ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Providers');
  }
};

/**
 * Deletes a Providers record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Providers to delete.
 * @returns A promise resolving to the deleted Providers record.
 */
export const deleteProviders = async (
  c: Context, 
  id: string
): Promise<ProvidersType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.providers.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Providers ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Providers');
  }
};
