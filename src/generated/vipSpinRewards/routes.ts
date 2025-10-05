
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  VipSpinRewardsSchema,
  createVipSpinRewardsSchema,
  updateVipSpinRewardsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listVipSpinRewardsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['VipSpinRewards'],
  summary: 'List all vipSpinRewardss',
  responses: {
    200: {
      description: 'Returns a list of vipSpinRewardss',
      content: {
        'application/json': {
          schema: z.array(VipSpinRewardsSchema),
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

const createVipSpinRewardsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['VipSpinRewards'],
  summary: 'Create a new vipSpinRewards',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createVipSpinRewardsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created vipSpinRewards',
      content: {
        'application/json': {
          schema: VipSpinRewardsSchema,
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

const getVipSpinRewardsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['VipSpinRewards'],
  summary: 'Get a vipSpinRewards by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the vipSpinRewards',
      content: {
        'application/json': {
          schema: VipSpinRewardsSchema,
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
      description: "VipSpinRewards not found",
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

const updateVipSpinRewardsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['VipSpinRewards'],
  summary: 'Update a vipSpinRewards by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateVipSpinRewardsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated vipSpinRewards',
      content: {
        'application/json': {
          schema: VipSpinRewardsSchema,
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
      description: "VipSpinRewards not found",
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

const deleteVipSpinRewardsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['VipSpinRewards'],
  summary: 'Delete a vipSpinRewards by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'VipSpinRewards deleted successfully',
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
      description: "VipSpinRewards not found",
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
const vipSpinRewardsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
vipSpinRewardsRoutes.openapi(listVipSpinRewardsRoute, controller.listVipSpinRewards as Handler);
vipSpinRewardsRoutes.openapi(createVipSpinRewardsRoute, controller.createVipSpinRewards as Handler);

vipSpinRewardsRoutes.openapi(getVipSpinRewardsByIdRoute, controller.getVipSpinRewardsById as Handler);
vipSpinRewardsRoutes.openapi(updateVipSpinRewardsRoute, controller.updateVipSpinRewards as Handler);
vipSpinRewardsRoutes.openapi(deleteVipSpinRewardsRoute, controller.deleteVipSpinRewards as Handler);

export default vipSpinRewardsRoutes;
