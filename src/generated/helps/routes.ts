
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  HelpsSchema,
  createHelpsSchema,
  updateHelpsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listHelpsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Helps'],
  summary: 'List all helpss',
  responses: {
    200: {
      description: 'Returns a list of helpss',
      content: {
        'application/json': {
          schema: z.array(HelpsSchema),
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

const createHelpsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Helps'],
  summary: 'Create a new helps',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createHelpsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created helps',
      content: {
        'application/json': {
          schema: HelpsSchema,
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

const getHelpsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Helps'],
  summary: 'Get a helps by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the helps',
      content: {
        'application/json': {
          schema: HelpsSchema,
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
      description: "Helps not found",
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

const updateHelpsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Helps'],
  summary: 'Update a helps by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateHelpsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated helps',
      content: {
        'application/json': {
          schema: HelpsSchema,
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
      description: "Helps not found",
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

const deleteHelpsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Helps'],
  summary: 'Delete a helps by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Helps deleted successfully',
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
      description: "Helps not found",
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
const helpsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
helpsRoutes.openapi(listHelpsRoute, controller.listHelps as Handler);
helpsRoutes.openapi(createHelpsRoute, controller.createHelps as Handler);

helpsRoutes.openapi(getHelpsByIdRoute, controller.getHelpsById as Handler);
helpsRoutes.openapi(updateHelpsRoute, controller.updateHelps as Handler);
helpsRoutes.openapi(deleteHelpsRoute, controller.deleteHelps as Handler);

export default helpsRoutes;
