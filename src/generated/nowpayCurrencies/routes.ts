
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  NowpayCurrenciesSchema,
  createNowpayCurrenciesSchema,
  updateNowpayCurrenciesSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listNowpayCurrenciesRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['NowpayCurrencies'],
  summary: 'List all nowpayCurrenciess',
  responses: {
    200: {
      description: 'Returns a list of nowpayCurrenciess',
      content: {
        'application/json': {
          schema: z.array(NowpayCurrenciesSchema),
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

const createNowpayCurrenciesRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['NowpayCurrencies'],
  summary: 'Create a new nowpayCurrencies',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createNowpayCurrenciesSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created nowpayCurrencies',
      content: {
        'application/json': {
          schema: NowpayCurrenciesSchema,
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

const getNowpayCurrenciesByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['NowpayCurrencies'],
  summary: 'Get a nowpayCurrencies by ID',
  request: {
    params: z.object({
      id: z.coerce.number(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the nowpayCurrencies',
      content: {
        'application/json': {
          schema: NowpayCurrenciesSchema,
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
      description: "NowpayCurrencies not found",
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

const updateNowpayCurrenciesRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['NowpayCurrencies'],
  summary: 'Update a nowpayCurrencies by ID',
  request: {
    params: z.object({
      id: z.coerce.number(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateNowpayCurrenciesSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated nowpayCurrencies',
      content: {
        'application/json': {
          schema: NowpayCurrenciesSchema,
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
      description: "NowpayCurrencies not found",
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

const deleteNowpayCurrenciesRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['NowpayCurrencies'],
  summary: 'Delete a nowpayCurrencies by ID',
  request: {
    params: z.object({
      id: z.coerce.number(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'NowpayCurrencies deleted successfully',
      content: {
        'application/json': {
            // Optional: Return the deleted object's ID or a success message
            schema: z.object({ id: z.coerce.number() })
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
      description: "NowpayCurrencies not found",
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
const nowpayCurrenciesRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
nowpayCurrenciesRoutes.openapi(listNowpayCurrenciesRoute, controller.listNowpayCurrencies as Handler);
nowpayCurrenciesRoutes.openapi(createNowpayCurrenciesRoute, controller.createNowpayCurrencies as Handler);

nowpayCurrenciesRoutes.openapi(getNowpayCurrenciesByIdRoute, controller.getNowpayCurrenciesById as Handler);
nowpayCurrenciesRoutes.openapi(updateNowpayCurrenciesRoute, controller.updateNowpayCurrencies as Handler);
nowpayCurrenciesRoutes.openapi(deleteNowpayCurrenciesRoute, controller.deleteNowpayCurrencies as Handler);

export default nowpayCurrenciesRoutes;
