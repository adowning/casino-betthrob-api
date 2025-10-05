
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  BalancesSchema,
  createBalancesSchema,
  updateBalancesSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listBalancesRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Balances'],
  summary: 'List all balancess',
  responses: {
    200: {
      description: 'Returns a list of balancess',
      content: {
        'application/json': {
          schema: z.array(BalancesSchema),
        },
      },
    },
    // --- Add standard error responses ---
    500: {
      description: "Internal Server Error",
      content: {
        "application/json": {
          schema: ErrorSchema,
        },
      },
    },
  },
});

const createBalancesRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Balances'],
  summary: 'Create a new balances',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createBalancesSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created balances',
      content: {
        'application/json': {
          schema: BalancesSchema,
        },
      },
    },
    // --- Add standard error responses ---
    400: {
      description: "Invalid input data",
      content: {
        "application/json": {
          schema: ErrorSchema, // Use standard error schema
        },
      },
    },
    500: {
      description: "Internal Server Error",
      content: {
        "application/json": {
          schema: ErrorSchema,
        },
      },
    },
  },
});

const getBalancesByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Balances'],
  summary: 'Get a balances by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the balances',
      content: {
        'application/json': {
          schema: BalancesSchema,
        },
      },
    },
    // --- Add standard error responses ---
    400: { // Potential for bad ID format, though covered by Zod param validation
        description: "Invalid ID format",
        content: {
           'application/json': {
               schema: ErrorSchema
           }
        }
    },
    404: {
      description: "Balances not found",
      content: {
        "application/json": {
          schema: ErrorSchema, // Use standard error schema
        },
      },
    },
    500: {
      description: "Internal Server Error",
      content: {
        "application/json": {
          schema: ErrorSchema,
        },
      },
    },
  },
});

const updateBalancesRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Balances'],
  summary: 'Update a balances by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateBalancesSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated balances',
      content: {
        'application/json': {
          schema: BalancesSchema,
        },
      },
    },
    // --- Add standard error responses ---
    400: {
      description: "Invalid input data or ID format",
      content: {
        "application/json": {
          schema: ErrorSchema,
        },
      },
    },
    404: {
      description: "Balances not found",
      content: {
        "application/json": {
          schema: ErrorSchema,
        },
      },
    },
    500: {
      description: "Internal Server Error",
      content: {
        "application/json": {
          schema: ErrorSchema,
        },
      },
    },
  },
});

const deleteBalancesRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Balances'],
  summary: 'Delete a balances by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Balances deleted successfully',
      content: {
        'application/json': {
            // Optional: Return the deleted object's ID or a success message
            schema: z.object({ id: z.string() })
        },
      },
    },
    // --- Add standard error responses ---
     400: { // Potential for bad ID format
        description: "Invalid ID format",
        content: {
           'application/json': {
               schema: ErrorSchema
           }
        }
    },
    404: {
      description: "Balances not found",
      content: {
        "application/json": {
          schema: ErrorSchema,
        },
      },
    },
    500: {
      description: "Internal Server Error",
      content: {
        "application/json": {
          schema: ErrorSchema,
        },
      },
    },
  },
});
// --- Hono App Setup ---
const balancesRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
balancesRoutes.openapi(listBalancesRoute, controller.listBalances as Handler);
balancesRoutes.openapi(createBalancesRoute, controller.createBalances as Handler);

balancesRoutes.openapi(getBalancesByIdRoute, controller.getBalancesById as Handler);
balancesRoutes.openapi(updateBalancesRoute, controller.updateBalances as Handler);
balancesRoutes.openapi(deleteBalancesRoute, controller.deleteBalances as Handler);

export default balancesRoutes;
