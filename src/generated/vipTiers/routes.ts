
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  VipTiersSchema,
  createVipTiersSchema,
  updateVipTiersSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listVipTiersRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['VipTiers'],
  summary: 'List all vipTierss',
  responses: {
    200: {
      description: 'Returns a list of vipTierss',
      content: {
        'application/json': {
          schema: z.array(VipTiersSchema),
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

const createVipTiersRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['VipTiers'],
  summary: 'Create a new vipTiers',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createVipTiersSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created vipTiers',
      content: {
        'application/json': {
          schema: VipTiersSchema,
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

const getVipTiersByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['VipTiers'],
  summary: 'Get a vipTiers by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the vipTiers',
      content: {
        'application/json': {
          schema: VipTiersSchema,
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
      description: "VipTiers not found",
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

const updateVipTiersRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['VipTiers'],
  summary: 'Update a vipTiers by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateVipTiersSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated vipTiers',
      content: {
        'application/json': {
          schema: VipTiersSchema,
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
      description: "VipTiers not found",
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

const deleteVipTiersRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['VipTiers'],
  summary: 'Delete a vipTiers by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'VipTiers deleted successfully',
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
      description: "VipTiers not found",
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
const vipTiersRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
vipTiersRoutes.openapi(listVipTiersRoute, controller.listVipTiers as Handler);
vipTiersRoutes.openapi(createVipTiersRoute, controller.createVipTiers as Handler);

vipTiersRoutes.openapi(getVipTiersByIdRoute, controller.getVipTiersById as Handler);
vipTiersRoutes.openapi(updateVipTiersRoute, controller.updateVipTiers as Handler);
vipTiersRoutes.openapi(deleteVipTiersRoute, controller.deleteVipTiers as Handler);

export default vipTiersRoutes;
