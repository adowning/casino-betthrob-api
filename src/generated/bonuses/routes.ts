
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  BonusesSchema,
  createBonusesSchema,
  updateBonusesSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listBonusesRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Bonuses'],
  summary: 'List all bonusess',
  responses: {
    200: {
      description: 'Returns a list of bonusess',
      content: {
        'application/json': {
          schema: z.array(BonusesSchema),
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

const createBonusesRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Bonuses'],
  summary: 'Create a new bonuses',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createBonusesSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created bonuses',
      content: {
        'application/json': {
          schema: BonusesSchema,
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

const getBonusesByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Bonuses'],
  summary: 'Get a bonuses by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the bonuses',
      content: {
        'application/json': {
          schema: BonusesSchema,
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
      description: "Bonuses not found",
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

const updateBonusesRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Bonuses'],
  summary: 'Update a bonuses by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateBonusesSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated bonuses',
      content: {
        'application/json': {
          schema: BonusesSchema,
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
      description: "Bonuses not found",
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

const deleteBonusesRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Bonuses'],
  summary: 'Delete a bonuses by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Bonuses deleted successfully',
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
      description: "Bonuses not found",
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
const bonusesRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
bonusesRoutes.openapi(listBonusesRoute, controller.listBonuses as Handler);
bonusesRoutes.openapi(createBonusesRoute, controller.createBonuses as Handler);

bonusesRoutes.openapi(getBonusesByIdRoute, controller.getBonusesById as Handler);
bonusesRoutes.openapi(updateBonusesRoute, controller.updateBonuses as Handler);
bonusesRoutes.openapi(deleteBonusesRoute, controller.deleteBonuses as Handler);

export default bonusesRoutes;
