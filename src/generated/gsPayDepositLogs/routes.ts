
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  GsPayDepositLogsSchema,
  createGsPayDepositLogsSchema,
  updateGsPayDepositLogsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listGsPayDepositLogsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['GsPayDepositLogs'],
  summary: 'List all gsPayDepositLogss',
  responses: {
    200: {
      description: 'Returns a list of gsPayDepositLogss',
      content: {
        'application/json': {
          schema: z.array(GsPayDepositLogsSchema),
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

const createGsPayDepositLogsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['GsPayDepositLogs'],
  summary: 'Create a new gsPayDepositLogs',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createGsPayDepositLogsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created gsPayDepositLogs',
      content: {
        'application/json': {
          schema: GsPayDepositLogsSchema,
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

const getGsPayDepositLogsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['GsPayDepositLogs'],
  summary: 'Get a gsPayDepositLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the gsPayDepositLogs',
      content: {
        'application/json': {
          schema: GsPayDepositLogsSchema,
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
      description: "GsPayDepositLogs not found",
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

const updateGsPayDepositLogsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['GsPayDepositLogs'],
  summary: 'Update a gsPayDepositLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateGsPayDepositLogsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated gsPayDepositLogs',
      content: {
        'application/json': {
          schema: GsPayDepositLogsSchema,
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
      description: "GsPayDepositLogs not found",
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

const deleteGsPayDepositLogsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['GsPayDepositLogs'],
  summary: 'Delete a gsPayDepositLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'GsPayDepositLogs deleted successfully',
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
      description: "GsPayDepositLogs not found",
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
const gsPayDepositLogsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
gsPayDepositLogsRoutes.openapi(listGsPayDepositLogsRoute, controller.listGsPayDepositLogs as Handler);
gsPayDepositLogsRoutes.openapi(createGsPayDepositLogsRoute, controller.createGsPayDepositLogs as Handler);

gsPayDepositLogsRoutes.openapi(getGsPayDepositLogsByIdRoute, controller.getGsPayDepositLogsById as Handler);
gsPayDepositLogsRoutes.openapi(updateGsPayDepositLogsRoute, controller.updateGsPayDepositLogs as Handler);
gsPayDepositLogsRoutes.openapi(deleteGsPayDepositLogsRoute, controller.deleteGsPayDepositLogs as Handler);

export default gsPayDepositLogsRoutes;
