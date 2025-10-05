
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  CurrenciesSchema,
  createCurrenciesSchema,
  updateCurrenciesSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listCurrenciesRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Currencies'],
  summary: 'List all currenciess',
  responses: {
    200: {
      description: 'Returns a list of currenciess',
      content: {
        'application/json': {
          schema: z.array(CurrenciesSchema),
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

const createCurrenciesRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Currencies'],
  summary: 'Create a new currencies',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createCurrenciesSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created currencies',
      content: {
        'application/json': {
          schema: CurrenciesSchema,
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

const getCurrenciesByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Currencies'],
  summary: 'Get a currencies by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the currencies',
      content: {
        'application/json': {
          schema: CurrenciesSchema,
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
      description: "Currencies not found",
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

const updateCurrenciesRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Currencies'],
  summary: 'Update a currencies by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateCurrenciesSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated currencies',
      content: {
        'application/json': {
          schema: CurrenciesSchema,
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
      description: "Currencies not found",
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

const deleteCurrenciesRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Currencies'],
  summary: 'Delete a currencies by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Currencies deleted successfully',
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
      description: "Currencies not found",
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
const currenciesRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
currenciesRoutes.openapi(listCurrenciesRoute, controller.listCurrencies as Handler);
currenciesRoutes.openapi(createCurrenciesRoute, controller.createCurrencies as Handler);

currenciesRoutes.openapi(getCurrenciesByIdRoute, controller.getCurrenciesById as Handler);
currenciesRoutes.openapi(updateCurrenciesRoute, controller.updateCurrencies as Handler);
currenciesRoutes.openapi(deleteCurrenciesRoute, controller.deleteCurrencies as Handler);

export default currenciesRoutes;
