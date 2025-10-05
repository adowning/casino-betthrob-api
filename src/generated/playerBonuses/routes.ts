
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  PlayerBonusesSchema,
  createPlayerBonusesSchema,
  updatePlayerBonusesSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listPlayerBonusesRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['PlayerBonuses'],
  summary: 'List all playerBonusess',
  responses: {
    200: {
      description: 'Returns a list of playerBonusess',
      content: {
        'application/json': {
          schema: z.array(PlayerBonusesSchema),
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

const createPlayerBonusesRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['PlayerBonuses'],
  summary: 'Create a new playerBonuses',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createPlayerBonusesSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created playerBonuses',
      content: {
        'application/json': {
          schema: PlayerBonusesSchema,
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

const getPlayerBonusesByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['PlayerBonuses'],
  summary: 'Get a playerBonuses by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the playerBonuses',
      content: {
        'application/json': {
          schema: PlayerBonusesSchema,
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
      description: "PlayerBonuses not found",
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

const updatePlayerBonusesRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['PlayerBonuses'],
  summary: 'Update a playerBonuses by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updatePlayerBonusesSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated playerBonuses',
      content: {
        'application/json': {
          schema: PlayerBonusesSchema,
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
      description: "PlayerBonuses not found",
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

const deletePlayerBonusesRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['PlayerBonuses'],
  summary: 'Delete a playerBonuses by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'PlayerBonuses deleted successfully',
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
      description: "PlayerBonuses not found",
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
const playerBonusesRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
playerBonusesRoutes.openapi(listPlayerBonusesRoute, controller.listPlayerBonuses as Handler);
playerBonusesRoutes.openapi(createPlayerBonusesRoute, controller.createPlayerBonuses as Handler);

playerBonusesRoutes.openapi(getPlayerBonusesByIdRoute, controller.getPlayerBonusesById as Handler);
playerBonusesRoutes.openapi(updatePlayerBonusesRoute, controller.updatePlayerBonuses as Handler);
playerBonusesRoutes.openapi(deletePlayerBonusesRoute, controller.deletePlayerBonuses as Handler);

export default playerBonusesRoutes;
