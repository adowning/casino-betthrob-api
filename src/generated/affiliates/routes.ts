
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  AffiliatesSchema,
  createAffiliatesSchema,
  updateAffiliatesSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listAffiliatesRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Affiliates'],
  summary: 'List all affiliatess',
  responses: {
    200: {
      description: 'Returns a list of affiliatess',
      content: {
        'application/json': {
          schema: z.array(AffiliatesSchema),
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

const createAffiliatesRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Affiliates'],
  summary: 'Create a new affiliates',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createAffiliatesSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created affiliates',
      content: {
        'application/json': {
          schema: AffiliatesSchema,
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

const getAffiliatesByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Affiliates'],
  summary: 'Get a affiliates by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the affiliates',
      content: {
        'application/json': {
          schema: AffiliatesSchema,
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
      description: "Affiliates not found",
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

const updateAffiliatesRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Affiliates'],
  summary: 'Update a affiliates by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateAffiliatesSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated affiliates',
      content: {
        'application/json': {
          schema: AffiliatesSchema,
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
      description: "Affiliates not found",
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

const deleteAffiliatesRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Affiliates'],
  summary: 'Delete a affiliates by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Affiliates deleted successfully',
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
      description: "Affiliates not found",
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
const affiliatesRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
affiliatesRoutes.openapi(listAffiliatesRoute, controller.listAffiliates as Handler);
affiliatesRoutes.openapi(createAffiliatesRoute, controller.createAffiliates as Handler);

affiliatesRoutes.openapi(getAffiliatesByIdRoute, controller.getAffiliatesById as Handler);
affiliatesRoutes.openapi(updateAffiliatesRoute, controller.updateAffiliates as Handler);
affiliatesRoutes.openapi(deleteAffiliatesRoute, controller.deleteAffiliates as Handler);

export default affiliatesRoutes;
