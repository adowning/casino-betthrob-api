
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  VipLevelsSchema,
  createVipLevelsSchema,
  updateVipLevelsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listVipLevelsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['VipLevels'],
  summary: 'List all vipLevelss',
  responses: {
    200: {
      description: 'Returns a list of vipLevelss',
      content: {
        'application/json': {
          schema: z.array(VipLevelsSchema),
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

const createVipLevelsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['VipLevels'],
  summary: 'Create a new vipLevels',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createVipLevelsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created vipLevels',
      content: {
        'application/json': {
          schema: VipLevelsSchema,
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

const getVipLevelsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['VipLevels'],
  summary: 'Get a vipLevels by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the vipLevels',
      content: {
        'application/json': {
          schema: VipLevelsSchema,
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
      description: "VipLevels not found",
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

const updateVipLevelsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['VipLevels'],
  summary: 'Update a vipLevels by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateVipLevelsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated vipLevels',
      content: {
        'application/json': {
          schema: VipLevelsSchema,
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
      description: "VipLevels not found",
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

const deleteVipLevelsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['VipLevels'],
  summary: 'Delete a vipLevels by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'VipLevels deleted successfully',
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
      description: "VipLevels not found",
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
const vipLevelsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
vipLevelsRoutes.openapi(listVipLevelsRoute, controller.listVipLevels as Handler);
vipLevelsRoutes.openapi(createVipLevelsRoute, controller.createVipLevels as Handler);

vipLevelsRoutes.openapi(getVipLevelsByIdRoute, controller.getVipLevelsById as Handler);
vipLevelsRoutes.openapi(updateVipLevelsRoute, controller.updateVipLevels as Handler);
vipLevelsRoutes.openapi(deleteVipLevelsRoute, controller.deleteVipLevels as Handler);

export default vipLevelsRoutes;
