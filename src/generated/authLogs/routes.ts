
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  AuthLogsSchema,
  createAuthLogsSchema,
  updateAuthLogsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listAuthLogsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['AuthLogs'],
  summary: 'List all authLogss',
  responses: {
    200: {
      description: 'Returns a list of authLogss',
      content: {
        'application/json': {
          schema: z.array(AuthLogsSchema),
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

const createAuthLogsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['AuthLogs'],
  summary: 'Create a new authLogs',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createAuthLogsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created authLogs',
      content: {
        'application/json': {
          schema: AuthLogsSchema,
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

const getAuthLogsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['AuthLogs'],
  summary: 'Get a authLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the authLogs',
      content: {
        'application/json': {
          schema: AuthLogsSchema,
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
      description: "AuthLogs not found",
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

const updateAuthLogsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['AuthLogs'],
  summary: 'Update a authLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateAuthLogsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated authLogs',
      content: {
        'application/json': {
          schema: AuthLogsSchema,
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
      description: "AuthLogs not found",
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

const deleteAuthLogsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['AuthLogs'],
  summary: 'Delete a authLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'AuthLogs deleted successfully',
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
      description: "AuthLogs not found",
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
const authLogsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
authLogsRoutes.openapi(listAuthLogsRoute, controller.listAuthLogs as Handler);
authLogsRoutes.openapi(createAuthLogsRoute, controller.createAuthLogs as Handler);

authLogsRoutes.openapi(getAuthLogsByIdRoute, controller.getAuthLogsById as Handler);
authLogsRoutes.openapi(updateAuthLogsRoute, controller.updateAuthLogs as Handler);
authLogsRoutes.openapi(deleteAuthLogsRoute, controller.deleteAuthLogs as Handler);

export default authLogsRoutes;
