
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  BannersSchema,
  createBannersSchema,
  updateBannersSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listBannersRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Banners'],
  summary: 'List all bannerss',
  responses: {
    200: {
      description: 'Returns a list of bannerss',
      content: {
        'application/json': {
          schema: z.array(BannersSchema),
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

const createBannersRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Banners'],
  summary: 'Create a new banners',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createBannersSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created banners',
      content: {
        'application/json': {
          schema: BannersSchema,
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

const getBannersByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Banners'],
  summary: 'Get a banners by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the banners',
      content: {
        'application/json': {
          schema: BannersSchema,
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
      description: "Banners not found",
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

const updateBannersRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Banners'],
  summary: 'Update a banners by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateBannersSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated banners',
      content: {
        'application/json': {
          schema: BannersSchema,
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
      description: "Banners not found",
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

const deleteBannersRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Banners'],
  summary: 'Delete a banners by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Banners deleted successfully',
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
      description: "Banners not found",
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
const bannersRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
bannersRoutes.openapi(listBannersRoute, controller.listBanners as Handler);
bannersRoutes.openapi(createBannersRoute, controller.createBanners as Handler);

bannersRoutes.openapi(getBannersByIdRoute, controller.getBannersById as Handler);
bannersRoutes.openapi(updateBannersRoute, controller.updateBanners as Handler);
bannersRoutes.openapi(deleteBannersRoute, controller.deleteBanners as Handler);

export default bannersRoutes;
