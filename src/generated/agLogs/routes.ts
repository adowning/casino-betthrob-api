
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  AgLogsSchema,
  createAgLogsSchema,
  updateAgLogsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listAgLogsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['AgLogs'],
  summary: 'List all agLogss',
  responses: {
    200: {
      description: 'Returns a list of agLogss',
      content: {
        'application/json': {
          schema: z.array(AgLogsSchema),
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

const createAgLogsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['AgLogs'],
  summary: 'Create a new agLogs',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createAgLogsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created agLogs',
      content: {
        'application/json': {
          schema: AgLogsSchema,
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

const getAgLogsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['AgLogs'],
  summary: 'Get a agLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the agLogs',
      content: {
        'application/json': {
          schema: AgLogsSchema,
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
      description: "AgLogs not found",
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

const updateAgLogsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['AgLogs'],
  summary: 'Update a agLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateAgLogsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated agLogs',
      content: {
        'application/json': {
          schema: AgLogsSchema,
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
      description: "AgLogs not found",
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

const deleteAgLogsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['AgLogs'],
  summary: 'Delete a agLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'AgLogs deleted successfully',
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
      description: "AgLogs not found",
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
const agLogsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
agLogsRoutes.openapi(listAgLogsRoute, controller.listAgLogs as Handler);
agLogsRoutes.openapi(createAgLogsRoute, controller.createAgLogs as Handler);

agLogsRoutes.openapi(getAgLogsByIdRoute, controller.getAgLogsById as Handler);
agLogsRoutes.openapi(updateAgLogsRoute, controller.updateAgLogs as Handler);
agLogsRoutes.openapi(deleteAgLogsRoute, controller.deleteAgLogs as Handler);

export default agLogsRoutes;
