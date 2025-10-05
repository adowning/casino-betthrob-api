
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { users as UsersType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createUsersSchema, updateUsersSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateUsersInput = z.infer<typeof createUsersSchema>;
type UpdateUsersInput = z.infer<typeof updateUsersSchema>;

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
 * Finds multiple Users records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Users records.
 */
export const findManyUsers = async (c: Context): Promise<UsersType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.users.findMany();
  } catch (error) {
    console.error('Error fetching Userss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Userss');
  }
};

/**
 * Creates a new Users record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Users.
 * @returns A promise resolving to the created Users record.
 */
export const createUsers = async (
  c: Context, 
  data: CreateUsersInput
): Promise<UsersType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.users.create({ data });
  } catch (error) {
    console.error('Error creating Users:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Users');
  }
};

/**
 * Finds a single Users record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Users to find.
 * @returns A promise resolving to the Users record or null if not found.
 */
export const findUsersById = async (
  c: Context, 
  id: string
): Promise<UsersType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.users.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Users by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Users by ID');
  }
};

/**
 * Updates a Users record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Users to update.
 * @param data The data to update the Users with.
 * @returns A promise resolving to the updated Users record.
 */
export const updateUsers = async (
  c: Context, 
  id: string, 
  data: UpdateUsersInput
): Promise<UsersType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.users.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Users ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Users');
  }
};

/**
 * Deletes a Users record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Users to delete.
 * @returns A promise resolving to the deleted Users record.
 */
export const deleteUsers = async (
  c: Context, 
  id: string
): Promise<UsersType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.users.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Users ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Users');
  }
};
