
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  GsPayWithdrawLogsSchema,
  createGsPayWithdrawLogsSchema,
  updateGsPayWithdrawLogsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listGsPayWithdrawLogsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['GsPayWithdrawLogs'],
  summary: 'List all gsPayWithdrawLogss',
  responses: {
    200: {
      description: 'Returns a list of gsPayWithdrawLogss',
      content: {
        'application/json': {
          schema: z.array(GsPayWithdrawLogsSchema),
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

const createGsPayWithdrawLogsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['GsPayWithdrawLogs'],
  summary: 'Create a new gsPayWithdrawLogs',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createGsPayWithdrawLogsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created gsPayWithdrawLogs',
      content: {
        'application/json': {
          schema: GsPayWithdrawLogsSchema,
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

const getGsPayWithdrawLogsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['GsPayWithdrawLogs'],
  summary: 'Get a gsPayWithdrawLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the gsPayWithdrawLogs',
      content: {
        'application/json': {
          schema: GsPayWithdrawLogsSchema,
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
      description: "GsPayWithdrawLogs not found",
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

const updateGsPayWithdrawLogsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['GsPayWithdrawLogs'],
  summary: 'Update a gsPayWithdrawLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateGsPayWithdrawLogsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated gsPayWithdrawLogs',
      content: {
        'application/json': {
          schema: GsPayWithdrawLogsSchema,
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
      description: "GsPayWithdrawLogs not found",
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

const deleteGsPayWithdrawLogsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['GsPayWithdrawLogs'],
  summary: 'Delete a gsPayWithdrawLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'GsPayWithdrawLogs deleted successfully',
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
      description: "GsPayWithdrawLogs not found",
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
const gsPayWithdrawLogsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
gsPayWithdrawLogsRoutes.openapi(listGsPayWithdrawLogsRoute, controller.listGsPayWithdrawLogs as Handler);
gsPayWithdrawLogsRoutes.openapi(createGsPayWithdrawLogsRoute, controller.createGsPayWithdrawLogs as Handler);

gsPayWithdrawLogsRoutes.openapi(getGsPayWithdrawLogsByIdRoute, controller.getGsPayWithdrawLogsById as Handler);
gsPayWithdrawLogsRoutes.openapi(updateGsPayWithdrawLogsRoute, controller.updateGsPayWithdrawLogs as Handler);
gsPayWithdrawLogsRoutes.openapi(deleteGsPayWithdrawLogsRoute, controller.deleteGsPayWithdrawLogs as Handler);

export default gsPayWithdrawLogsRoutes;
