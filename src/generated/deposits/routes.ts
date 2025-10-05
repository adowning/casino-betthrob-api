
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  DepositsSchema,
  createDepositsSchema,
  updateDepositsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listDepositsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Deposits'],
  summary: 'List all depositss',
  responses: {
    200: {
      description: 'Returns a list of depositss',
      content: {
        'application/json': {
          schema: z.array(DepositsSchema),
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

const createDepositsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Deposits'],
  summary: 'Create a new deposits',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createDepositsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created deposits',
      content: {
        'application/json': {
          schema: DepositsSchema,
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

const getDepositsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Deposits'],
  summary: 'Get a deposits by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the deposits',
      content: {
        'application/json': {
          schema: DepositsSchema,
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
      description: "Deposits not found",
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

const updateDepositsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Deposits'],
  summary: 'Update a deposits by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateDepositsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated deposits',
      content: {
        'application/json': {
          schema: DepositsSchema,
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
      description: "Deposits not found",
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

const deleteDepositsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Deposits'],
  summary: 'Delete a deposits by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Deposits deleted successfully',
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
      description: "Deposits not found",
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
const depositsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
depositsRoutes.openapi(listDepositsRoute, controller.listDeposits as Handler);
depositsRoutes.openapi(createDepositsRoute, controller.createDeposits as Handler);

depositsRoutes.openapi(getDepositsByIdRoute, controller.getDepositsById as Handler);
depositsRoutes.openapi(updateDepositsRoute, controller.updateDeposits as Handler);
depositsRoutes.openapi(deleteDepositsRoute, controller.deleteDeposits as Handler);

export default depositsRoutes;
