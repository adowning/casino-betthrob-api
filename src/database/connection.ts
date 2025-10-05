import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import path from 'path';
import fs from 'fs';
import config from '../config';
import * as schema from './schema';

// =============================================================================
// DATABASE CONNECTION UTILITIES
// =============================================================================

export interface DatabaseConfig {
    connectionString: string;
    maxConnections?: number;
    idleTimeout?: number;
    maxLifetime?: number;
    ssl?: boolean | 'require' | 'prefer' | 'allow';
    debug?: boolean;
}

export class DatabaseConnectionManager {
    private client: postgres.Sql | null = null;
    private db: ReturnType<typeof drizzle> | null = null;
    private config: DatabaseConfig;

    constructor(config?: Partial<DatabaseConfig>) {
        this.config = {
            connectionString:
                config?.connectionString ||
                (config as any)?.postgresURL ||
                process.env.DATABASE_URL ||
                'postgresql://localhost:5432/casino_db',
            maxConnections: 20,
            idleTimeout: 20,
            maxLifetime: 60 * 30, // 30 minutes
            ssl: process.env.NODE_ENV === 'production' ? 'require' : false,
            debug: process.env.NODE_ENV === 'development',
            ...config
        };
    }

    /**
     * Initialize database connection
     */
    async connect(): Promise<void> {
        try {
            if (this.client) {
                await this.disconnect();
            }

            this.client = postgres(this.config.connectionString, {
                max: this.config.maxConnections,
                idle_timeout: this.config.idleTimeout,
                max_lifetime: this.config.maxLifetime,
                ssl: this.config.ssl,
                debug: this.config.debug
            });

            this.db = drizzle(this.client, { schema });

            // Test the connection
            await this.testConnection();

            console.log('✅ Database connected successfully');
        } catch (error) {
            console.error('❌ Database connection failed:', error);
            throw error;
        }
    }

    /**
     * Get database instance
     */
    getDatabase(): ReturnType<typeof drizzle> {
        if (!this.db) {
            throw new Error('Database not connected. Call connect() first.');
        }
        return this.db;
    }

    /**
     * Get raw client instance
     */
    getClient(): postgres.Sql {
        if (!this.client) {
            throw new Error('Database not connected. Call connect() first.');
        }
        return this.client;
    }

    /**
     * Test database connection
     */
    async testConnection(): Promise<boolean> {
        try {
            if (!this.client) {
                throw new Error('No database client available');
            }

            await this.client`SELECT 1 as test`;
            return true;
        } catch (error) {
            console.error('Database connection test failed:', error);
            return false;
        }
    }

    /**
     * Run database migrations
     */
    async runMigrations(): Promise<void> {
        try {
            if (!this.client || !this.db) {
                throw new Error('Database not connected. Call connect() first.');
            }

            const migrationsPath = path.join(process.cwd(), 'drizzle/migrations');

            // Check if migrations directory exists
            if (!fs.existsSync(migrationsPath)) {
                console.warn('⚠️  No migrations directory found. Skipping migrations.');
                return;
            }

            console.log('🔄 Running database migrations...');
            await migrate(this.db, { migrationsFolder: migrationsPath });
            console.log('✅ Database migrations completed successfully');
        } catch (error) {
            console.error('❌ Database migration failed:', error);
            throw error;
        }
    }

    /**
     * Disconnect from database
     */
    async disconnect(): Promise<void> {
        try {
            if (this.client) {
                await this.client.end();
                this.client = null;
                this.db = null;
                console.log('✅ Database disconnected successfully');
            }
        } catch (error) {
            console.error('❌ Error disconnecting from database:', error);
            throw error;
        }
    }

    /**
     * Get connection info
     */
    getConnectionInfo(): DatabaseConfig {
        return { ...this.config };
    }

    /**
     * Health check for database
     */
    async healthCheck(): Promise<{
        status: 'healthy' | 'unhealthy';
        responseTime?: number;
        error?: string;
    }> {
        const startTime = Date.now();

        try {
            const isConnected = await this.testConnection();
            const responseTime = Date.now() - startTime;

            if (isConnected) {
                return {
                    status: 'healthy',
                    responseTime
                };
            } else {
                return {
                    status: 'unhealthy',
                    responseTime,
                    error: 'Connection test failed'
                };
            }
        } catch (error) {
            const responseTime = Date.now() - startTime;
            return {
                status: 'unhealthy',
                responseTime,
                error: error instanceof Error ? error.message : 'Unknown error'
            };
        }
    }
}

// =============================================================================
// CONVENIENCE FUNCTIONS
// =============================================================================

/**
 * Create a database connection manager instance
 */
export function createDatabaseManager(config?: Partial<DatabaseConfig>): DatabaseConnectionManager {
    return new DatabaseConnectionManager(config);
}

/**
 * Initialize database with migrations
 */
export async function initializeDatabase(config?: Partial<DatabaseConfig>): Promise<{
    db: ReturnType<typeof drizzle>;
    client: postgres.Sql;
    manager: DatabaseConnectionManager;
}> {
    const manager = new DatabaseConnectionManager(config);

    await manager.connect();
    await manager.runMigrations();

    return {
        db: manager.getDatabase(),
        client: manager.getClient(),
        manager
    };
}

/**
 * Quick health check
 */
export async function quickHealthCheck(): Promise<boolean> {
    const manager = new DatabaseConnectionManager();
    await manager.connect();
    const isHealthy = await manager.healthCheck();
    await manager.disconnect();
    return isHealthy.status === 'healthy';
}

// =============================================================================
// DEFAULT EXPORT
// =============================================================================

export default DatabaseConnectionManager;
