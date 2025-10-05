
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { nowpay_deposit_logs as NowpayDepositLogsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createNowpayDepositLogsSchema, updateNowpayDepositLogsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateNowpayDepositLogsInput = z.infer<typeof createNowpayDepositLogsSchema>;
type UpdateNowpayDepositLogsInput = z.infer<typeof updateNowpayDepositLogsSchema>;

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
 * Finds multiple NowpayDepositLogs records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of NowpayDepositLogs records.
 */
export const findManyNowpayDepositLogs = async (c: Context): Promise<NowpayDepositLogsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.nowpay_deposit_logs.findMany();
  } catch (error) {
    console.error('Error fetching NowpayDepositLogss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch NowpayDepositLogss');
  }
};

/**
 * Creates a new NowpayDepositLogs record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new NowpayDepositLogs.
 * @returns A promise resolving to the created NowpayDepositLogs record.
 */
export const createNowpayDepositLogs = async (
  c: Context, 
  data: CreateNowpayDepositLogsInput
): Promise<NowpayDepositLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.nowpay_deposit_logs.create({ data });
  } catch (error) {
    console.error('Error creating NowpayDepositLogs:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create NowpayDepositLogs');
  }
};

/**
 * Finds a single NowpayDepositLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the NowpayDepositLogs to find.
 * @returns A promise resolving to the NowpayDepositLogs record or null if not found.
 */
export const findNowpayDepositLogsById = async (
  c: Context, 
  id: string
): Promise<NowpayDepositLogsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.nowpay_deposit_logs.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching NowpayDepositLogs by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch NowpayDepositLogs by ID');
  }
};

/**
 * Updates a NowpayDepositLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the NowpayDepositLogs to update.
 * @param data The data to update the NowpayDepositLogs with.
 * @returns A promise resolving to the updated NowpayDepositLogs record.
 */
export const updateNowpayDepositLogs = async (
  c: Context, 
  id: string, 
  data: UpdateNowpayDepositLogsInput
): Promise<NowpayDepositLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.nowpay_deposit_logs.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating NowpayDepositLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update NowpayDepositLogs');
  }
};

/**
 * Deletes a NowpayDepositLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the NowpayDepositLogs to delete.
 * @returns A promise resolving to the deleted NowpayDepositLogs record.
 */
export const deleteNowpayDepositLogs = async (
  c: Context, 
  id: string
): Promise<NowpayDepositLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.nowpay_deposit_logs.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting NowpayDepositLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete NowpayDepositLogs');
  }
};
