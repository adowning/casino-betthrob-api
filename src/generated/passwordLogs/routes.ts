
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  PasswordLogsSchema,
  createPasswordLogsSchema,
  updatePasswordLogsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listPasswordLogsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['PasswordLogs'],
  summary: 'List all passwordLogss',
  responses: {
    200: {
      description: 'Returns a list of passwordLogss',
      content: {
        'application/json': {
          schema: z.array(PasswordLogsSchema),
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

const createPasswordLogsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['PasswordLogs'],
  summary: 'Create a new passwordLogs',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createPasswordLogsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created passwordLogs',
      content: {
        'application/json': {
          schema: PasswordLogsSchema,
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

const getPasswordLogsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['PasswordLogs'],
  summary: 'Get a passwordLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the passwordLogs',
      content: {
        'application/json': {
          schema: PasswordLogsSchema,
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
      description: "PasswordLogs not found",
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

const updatePasswordLogsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['PasswordLogs'],
  summary: 'Update a passwordLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updatePasswordLogsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated passwordLogs',
      content: {
        'application/json': {
          schema: PasswordLogsSchema,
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
      description: "PasswordLogs not found",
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

const deletePasswordLogsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['PasswordLogs'],
  summary: 'Delete a passwordLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'PasswordLogs deleted successfully',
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
      description: "PasswordLogs not found",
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
const passwordLogsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
passwordLogsRoutes.openapi(listPasswordLogsRoute, controller.listPasswordLogs as Handler);
passwordLogsRoutes.openapi(createPasswordLogsRoute, controller.createPasswordLogs as Handler);

passwordLogsRoutes.openapi(getPasswordLogsByIdRoute, controller.getPasswordLogsById as Handler);
passwordLogsRoutes.openapi(updatePasswordLogsRoute, controller.updatePasswordLogs as Handler);
passwordLogsRoutes.openapi(deletePasswordLogsRoute, controller.deletePasswordLogs as Handler);

export default passwordLogsRoutes;
