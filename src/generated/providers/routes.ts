
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  ProvidersSchema,
  createProvidersSchema,
  updateProvidersSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listProvidersRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Providers'],
  summary: 'List all providerss',
  responses: {
    200: {
      description: 'Returns a list of providerss',
      content: {
        'application/json': {
          schema: z.array(ProvidersSchema),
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

const createProvidersRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Providers'],
  summary: 'Create a new providers',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createProvidersSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created providers',
      content: {
        'application/json': {
          schema: ProvidersSchema,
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

const getProvidersByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Providers'],
  summary: 'Get a providers by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the providers',
      content: {
        'application/json': {
          schema: ProvidersSchema,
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
      description: "Providers not found",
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

const updateProvidersRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Providers'],
  summary: 'Update a providers by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateProvidersSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated providers',
      content: {
        'application/json': {
          schema: ProvidersSchema,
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
      description: "Providers not found",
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

const deleteProvidersRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Providers'],
  summary: 'Delete a providers by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Providers deleted successfully',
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
      description: "Providers not found",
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
const providersRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
providersRoutes.openapi(listProvidersRoute, controller.listProviders as Handler);
providersRoutes.openapi(createProvidersRoute, controller.createProviders as Handler);

providersRoutes.openapi(getProvidersByIdRoute, controller.getProvidersById as Handler);
providersRoutes.openapi(updateProvidersRoute, controller.updateProviders as Handler);
providersRoutes.openapi(deleteProvidersRoute, controller.deleteProviders as Handler);

export default providersRoutes;
