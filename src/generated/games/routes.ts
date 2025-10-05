
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  GamesSchema,
  createGamesSchema,
  updateGamesSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listGamesRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Games'],
  summary: 'List all gamess',
  responses: {
    200: {
      description: 'Returns a list of gamess',
      content: {
        'application/json': {
          schema: z.array(GamesSchema),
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

const createGamesRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Games'],
  summary: 'Create a new games',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createGamesSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created games',
      content: {
        'application/json': {
          schema: GamesSchema,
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

const getGamesByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Games'],
  summary: 'Get a games by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the games',
      content: {
        'application/json': {
          schema: GamesSchema,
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
      description: "Games not found",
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

const updateGamesRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Games'],
  summary: 'Update a games by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateGamesSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated games',
      content: {
        'application/json': {
          schema: GamesSchema,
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
      description: "Games not found",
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

const deleteGamesRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Games'],
  summary: 'Delete a games by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Games deleted successfully',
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
      description: "Games not found",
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
const gamesRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
gamesRoutes.openapi(listGamesRoute, controller.listGames as Handler);
gamesRoutes.openapi(createGamesRoute, controller.createGames as Handler);

gamesRoutes.openapi(getGamesByIdRoute, controller.getGamesById as Handler);
gamesRoutes.openapi(updateGamesRoute, controller.updateGames as Handler);
gamesRoutes.openapi(deleteGamesRoute, controller.deleteGames as Handler);

export default gamesRoutes;
