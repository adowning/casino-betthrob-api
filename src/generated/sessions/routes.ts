
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  SessionsSchema,
  createSessionsSchema,
  updateSessionsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listSessionsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Sessions'],
  summary: 'List all sessionss',
  responses: {
    200: {
      description: 'Returns a list of sessionss',
      content: {
        'application/json': {
          schema: z.array(SessionsSchema),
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

const createSessionsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Sessions'],
  summary: 'Create a new sessions',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createSessionsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created sessions',
      content: {
        'application/json': {
          schema: SessionsSchema,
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

const getSessionsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Sessions'],
  summary: 'Get a sessions by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the sessions',
      content: {
        'application/json': {
          schema: SessionsSchema,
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
      description: "Sessions not found",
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

const updateSessionsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Sessions'],
  summary: 'Update a sessions by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateSessionsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated sessions',
      content: {
        'application/json': {
          schema: SessionsSchema,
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
      description: "Sessions not found",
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

const deleteSessionsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Sessions'],
  summary: 'Delete a sessions by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Sessions deleted successfully',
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
      description: "Sessions not found",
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
const sessionsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
sessionsRoutes.openapi(listSessionsRoute, controller.listSessions as Handler);
sessionsRoutes.openapi(createSessionsRoute, controller.createSessions as Handler);

sessionsRoutes.openapi(getSessionsByIdRoute, controller.getSessionsById as Handler);
sessionsRoutes.openapi(updateSessionsRoute, controller.updateSessions as Handler);
sessionsRoutes.openapi(deleteSessionsRoute, controller.deleteSessions as Handler);

export default sessionsRoutes;
