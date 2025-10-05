
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  AgCategoriesSchema,
  createAgCategoriesSchema,
  updateAgCategoriesSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listAgCategoriesRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['AgCategories'],
  summary: 'List all agCategoriess',
  responses: {
    200: {
      description: 'Returns a list of agCategoriess',
      content: {
        'application/json': {
          schema: z.array(AgCategoriesSchema),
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

const createAgCategoriesRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['AgCategories'],
  summary: 'Create a new agCategories',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createAgCategoriesSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created agCategories',
      content: {
        'application/json': {
          schema: AgCategoriesSchema,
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

const getAgCategoriesByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['AgCategories'],
  summary: 'Get a agCategories by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the agCategories',
      content: {
        'application/json': {
          schema: AgCategoriesSchema,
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
      description: "AgCategories not found",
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

const updateAgCategoriesRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['AgCategories'],
  summary: 'Update a agCategories by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateAgCategoriesSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated agCategories',
      content: {
        'application/json': {
          schema: AgCategoriesSchema,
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
      description: "AgCategories not found",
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

const deleteAgCategoriesRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['AgCategories'],
  summary: 'Delete a agCategories by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'AgCategories deleted successfully',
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
      description: "AgCategories not found",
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
const agCategoriesRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
agCategoriesRoutes.openapi(listAgCategoriesRoute, controller.listAgCategories as Handler);
agCategoriesRoutes.openapi(createAgCategoriesRoute, controller.createAgCategories as Handler);

agCategoriesRoutes.openapi(getAgCategoriesByIdRoute, controller.getAgCategoriesById as Handler);
agCategoriesRoutes.openapi(updateAgCategoriesRoute, controller.updateAgCategories as Handler);
agCategoriesRoutes.openapi(deleteAgCategoriesRoute, controller.deleteAgCategories as Handler);

export default agCategoriesRoutes;
