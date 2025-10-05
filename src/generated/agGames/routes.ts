
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  AgGamesSchema,
  createAgGamesSchema,
  updateAgGamesSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listAgGamesRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['AgGames'],
  summary: 'List all agGamess',
  responses: {
    200: {
      description: 'Returns a list of agGamess',
      content: {
        'application/json': {
          schema: z.array(AgGamesSchema),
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

const createAgGamesRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['AgGames'],
  summary: 'Create a new agGames',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createAgGamesSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created agGames',
      content: {
        'application/json': {
          schema: AgGamesSchema,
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

const getAgGamesByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['AgGames'],
  summary: 'Get a agGames by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the agGames',
      content: {
        'application/json': {
          schema: AgGamesSchema,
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
      description: "AgGames not found",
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

const updateAgGamesRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['AgGames'],
  summary: 'Update a agGames by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateAgGamesSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated agGames',
      content: {
        'application/json': {
          schema: AgGamesSchema,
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
      description: "AgGames not found",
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

const deleteAgGamesRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['AgGames'],
  summary: 'Delete a agGames by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'AgGames deleted successfully',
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
      description: "AgGames not found",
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
const agGamesRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
agGamesRoutes.openapi(listAgGamesRoute, controller.listAgGames as Handler);
agGamesRoutes.openapi(createAgGamesRoute, controller.createAgGames as Handler);

agGamesRoutes.openapi(getAgGamesByIdRoute, controller.getAgGamesById as Handler);
agGamesRoutes.openapi(updateAgGamesRoute, controller.updateAgGames as Handler);
agGamesRoutes.openapi(deleteAgGamesRoute, controller.deleteAgGames as Handler);

export default agGamesRoutes;
