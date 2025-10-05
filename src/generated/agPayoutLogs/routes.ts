
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  AgPayoutLogsSchema,
  createAgPayoutLogsSchema,
  updateAgPayoutLogsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listAgPayoutLogsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['AgPayoutLogs'],
  summary: 'List all agPayoutLogss',
  responses: {
    200: {
      description: 'Returns a list of agPayoutLogss',
      content: {
        'application/json': {
          schema: z.array(AgPayoutLogsSchema),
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

const createAgPayoutLogsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['AgPayoutLogs'],
  summary: 'Create a new agPayoutLogs',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createAgPayoutLogsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created agPayoutLogs',
      content: {
        'application/json': {
          schema: AgPayoutLogsSchema,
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

const getAgPayoutLogsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['AgPayoutLogs'],
  summary: 'Get a agPayoutLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the agPayoutLogs',
      content: {
        'application/json': {
          schema: AgPayoutLogsSchema,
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
      description: "AgPayoutLogs not found",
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

const updateAgPayoutLogsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['AgPayoutLogs'],
  summary: 'Update a agPayoutLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateAgPayoutLogsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated agPayoutLogs',
      content: {
        'application/json': {
          schema: AgPayoutLogsSchema,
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
      description: "AgPayoutLogs not found",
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

const deleteAgPayoutLogsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['AgPayoutLogs'],
  summary: 'Delete a agPayoutLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'AgPayoutLogs deleted successfully',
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
      description: "AgPayoutLogs not found",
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
const agPayoutLogsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
agPayoutLogsRoutes.openapi(listAgPayoutLogsRoute, controller.listAgPayoutLogs as Handler);
agPayoutLogsRoutes.openapi(createAgPayoutLogsRoute, controller.createAgPayoutLogs as Handler);

agPayoutLogsRoutes.openapi(getAgPayoutLogsByIdRoute, controller.getAgPayoutLogsById as Handler);
agPayoutLogsRoutes.openapi(updateAgPayoutLogsRoute, controller.updateAgPayoutLogs as Handler);
agPayoutLogsRoutes.openapi(deleteAgPayoutLogsRoute, controller.deleteAgPayoutLogs as Handler);

export default agPayoutLogsRoutes;
