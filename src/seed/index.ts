#!/usr/bin/env tsx

import { seedDatabase, cleanupSeededData } from './orchestrator';

/**
 * Main seeding script
 * Usage:
 *   npm run seed          - Run full seeding
 *   npm run seed:clean    - Clean seeded data
 *   npm run seed:minimal  - Run minimal seeding for development
 */

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  try {
    switch (command) {
      case 'clean':
        console.log('🧹 Running cleanup...');
        await cleanupSeededData();
        break;

      case 'minimal':
        console.log('🚀 Running minimal seeding...');
        // TODO: Implement minimal seeding scenario
        await seedDatabase();
        break;

      case 'full':
      default:
        console.log('🚀 Running full seeding...');
        await seedDatabase();
        break;
    }

    console.log('✅ Operation completed successfully');
    process.exit(0);

  } catch (error) {
    console.error('❌ Operation failed:', error);
    process.exit(1);
  }
}

// Handle uncaught errors
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Run if called directly
if (require.main === module) {
  main();
}

export { seedDatabase, cleanupSeededData };