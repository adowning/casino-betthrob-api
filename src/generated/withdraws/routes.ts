
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  WithdrawsSchema,
  createWithdrawsSchema,
  updateWithdrawsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listWithdrawsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Withdraws'],
  summary: 'List all withdrawss',
  responses: {
    200: {
      description: 'Returns a list of withdrawss',
      content: {
        'application/json': {
          schema: z.array(WithdrawsSchema),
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

const createWithdrawsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Withdraws'],
  summary: 'Create a new withdraws',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createWithdrawsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created withdraws',
      content: {
        'application/json': {
          schema: WithdrawsSchema,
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

const getWithdrawsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Withdraws'],
  summary: 'Get a withdraws by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the withdraws',
      content: {
        'application/json': {
          schema: WithdrawsSchema,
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
      description: "Withdraws not found",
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

const updateWithdrawsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Withdraws'],
  summary: 'Update a withdraws by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateWithdrawsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated withdraws',
      content: {
        'application/json': {
          schema: WithdrawsSchema,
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
      description: "Withdraws not found",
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

const deleteWithdrawsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Withdraws'],
  summary: 'Delete a withdraws by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Withdraws deleted successfully',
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
      description: "Withdraws not found",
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
const withdrawsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
withdrawsRoutes.openapi(listWithdrawsRoute, controller.listWithdraws as Handler);
withdrawsRoutes.openapi(createWithdrawsRoute, controller.createWithdraws as Handler);

withdrawsRoutes.openapi(getWithdrawsByIdRoute, controller.getWithdrawsById as Handler);
withdrawsRoutes.openapi(updateWithdrawsRoute, controller.updateWithdraws as Handler);
withdrawsRoutes.openapi(deleteWithdrawsRoute, controller.deleteWithdraws as Handler);

export default withdrawsRoutes;
