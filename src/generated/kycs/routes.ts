
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  KycsSchema,
  createKycsSchema,
  updateKycsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listKycsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Kycs'],
  summary: 'List all kycss',
  responses: {
    200: {
      description: 'Returns a list of kycss',
      content: {
        'application/json': {
          schema: z.array(KycsSchema),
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

const createKycsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Kycs'],
  summary: 'Create a new kycs',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createKycsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created kycs',
      content: {
        'application/json': {
          schema: KycsSchema,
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

const getKycsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Kycs'],
  summary: 'Get a kycs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the kycs',
      content: {
        'application/json': {
          schema: KycsSchema,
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
      description: "Kycs not found",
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

const updateKycsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Kycs'],
  summary: 'Update a kycs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateKycsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated kycs',
      content: {
        'application/json': {
          schema: KycsSchema,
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
      description: "Kycs not found",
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

const deleteKycsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Kycs'],
  summary: 'Delete a kycs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Kycs deleted successfully',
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
      description: "Kycs not found",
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
const kycsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
kycsRoutes.openapi(listKycsRoute, controller.listKycs as Handler);
kycsRoutes.openapi(createKycsRoute, controller.createKycs as Handler);

kycsRoutes.openapi(getKycsByIdRoute, controller.getKycsById as Handler);
kycsRoutes.openapi(updateKycsRoute, controller.updateKycs as Handler);
kycsRoutes.openapi(deleteKycsRoute, controller.deleteKycs as Handler);

export default kycsRoutes;
