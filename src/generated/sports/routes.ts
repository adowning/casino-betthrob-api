
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  SportsSchema,
  createSportsSchema,
  updateSportsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listSportsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Sports'],
  summary: 'List all sportss',
  responses: {
    200: {
      description: 'Returns a list of sportss',
      content: {
        'application/json': {
          schema: z.array(SportsSchema),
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

const createSportsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Sports'],
  summary: 'Create a new sports',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createSportsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created sports',
      content: {
        'application/json': {
          schema: SportsSchema,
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

const getSportsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Sports'],
  summary: 'Get a sports by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the sports',
      content: {
        'application/json': {
          schema: SportsSchema,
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
      description: "Sports not found",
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

const updateSportsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Sports'],
  summary: 'Update a sports by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateSportsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated sports',
      content: {
        'application/json': {
          schema: SportsSchema,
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
      description: "Sports not found",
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

const deleteSportsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Sports'],
  summary: 'Delete a sports by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Sports deleted successfully',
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
      description: "Sports not found",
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
const sportsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
sportsRoutes.openapi(listSportsRoute, controller.listSports as Handler);
sportsRoutes.openapi(createSportsRoute, controller.createSports as Handler);

sportsRoutes.openapi(getSportsByIdRoute, controller.getSportsById as Handler);
sportsRoutes.openapi(updateSportsRoute, controller.updateSports as Handler);
sportsRoutes.openapi(deleteSportsRoute, controller.deleteSports as Handler);

export default sportsRoutes;
