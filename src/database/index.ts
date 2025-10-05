import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import config from '../config';
import * as schema from './schema';

// Database connection configuration
const connectionString = config.postgresURL || process.env.DATABASE_URL || 'postgresql://localhost:5432/casino_db';

// Create the connection instance
const client = postgres(connectionString, {
  max: 20, // Maximum number of connections
  idle_timeout: 20, // Close idle connections after 20 seconds
  max_lifetime: 60 * 30, // Close connections after 30 minutes
});

// Create the database instance with Drizzle ORM
export const db = drizzle(client, { schema });

// Export the client for direct queries if needed
export { client };

// Export all schema tables and types
export * from './schema';

// Graceful shutdown handling
export const closeDatabaseConnection = async () => {
  try {
    await client.end();
    console.log('Database connection closed successfully');
  } catch (error) {
    console.error('Error closing database connection:', error);
    throw error;
  }
};

// Health check function
export const checkDatabaseConnection = async (): Promise<boolean> => {
  try {
    await client`SELECT 1`;
    return true;
  } catch (error) {
    console.error('Database connection check failed:', error);
    return false;
  }
};