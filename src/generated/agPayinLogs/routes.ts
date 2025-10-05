
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  AgPayinLogsSchema,
  createAgPayinLogsSchema,
  updateAgPayinLogsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listAgPayinLogsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['AgPayinLogs'],
  summary: 'List all agPayinLogss',
  responses: {
    200: {
      description: 'Returns a list of agPayinLogss',
      content: {
        'application/json': {
          schema: z.array(AgPayinLogsSchema),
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

const createAgPayinLogsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['AgPayinLogs'],
  summary: 'Create a new agPayinLogs',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createAgPayinLogsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created agPayinLogs',
      content: {
        'application/json': {
          schema: AgPayinLogsSchema,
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

const getAgPayinLogsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['AgPayinLogs'],
  summary: 'Get a agPayinLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the agPayinLogs',
      content: {
        'application/json': {
          schema: AgPayinLogsSchema,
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
      description: "AgPayinLogs not found",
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

const updateAgPayinLogsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['AgPayinLogs'],
  summary: 'Update a agPayinLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateAgPayinLogsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated agPayinLogs',
      content: {
        'application/json': {
          schema: AgPayinLogsSchema,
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
      description: "AgPayinLogs not found",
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

const deleteAgPayinLogsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['AgPayinLogs'],
  summary: 'Delete a agPayinLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'AgPayinLogs deleted successfully',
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
      description: "AgPayinLogs not found",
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
const agPayinLogsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
agPayinLogsRoutes.openapi(listAgPayinLogsRoute, controller.listAgPayinLogs as Handler);
agPayinLogsRoutes.openapi(createAgPayinLogsRoute, controller.createAgPayinLogs as Handler);

agPayinLogsRoutes.openapi(getAgPayinLogsByIdRoute, controller.getAgPayinLogsById as Handler);
agPayinLogsRoutes.openapi(updateAgPayinLogsRoute, controller.updateAgPayinLogs as Handler);
agPayinLogsRoutes.openapi(deleteAgPayinLogsRoute, controller.deleteAgPayinLogs as Handler);

export default agPayinLogsRoutes;
