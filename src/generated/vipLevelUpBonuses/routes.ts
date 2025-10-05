
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  VipLevelUpBonusesSchema,
  createVipLevelUpBonusesSchema,
  updateVipLevelUpBonusesSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listVipLevelUpBonusesRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['VipLevelUpBonuses'],
  summary: 'List all vipLevelUpBonusess',
  responses: {
    200: {
      description: 'Returns a list of vipLevelUpBonusess',
      content: {
        'application/json': {
          schema: z.array(VipLevelUpBonusesSchema),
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

const createVipLevelUpBonusesRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['VipLevelUpBonuses'],
  summary: 'Create a new vipLevelUpBonuses',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createVipLevelUpBonusesSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created vipLevelUpBonuses',
      content: {
        'application/json': {
          schema: VipLevelUpBonusesSchema,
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

const getVipLevelUpBonusesByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['VipLevelUpBonuses'],
  summary: 'Get a vipLevelUpBonuses by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the vipLevelUpBonuses',
      content: {
        'application/json': {
          schema: VipLevelUpBonusesSchema,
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
      description: "VipLevelUpBonuses not found",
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

const updateVipLevelUpBonusesRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['VipLevelUpBonuses'],
  summary: 'Update a vipLevelUpBonuses by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateVipLevelUpBonusesSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated vipLevelUpBonuses',
      content: {
        'application/json': {
          schema: VipLevelUpBonusesSchema,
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
      description: "VipLevelUpBonuses not found",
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

const deleteVipLevelUpBonusesRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['VipLevelUpBonuses'],
  summary: 'Delete a vipLevelUpBonuses by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'VipLevelUpBonuses deleted successfully',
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
      description: "VipLevelUpBonuses not found",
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
const vipLevelUpBonusesRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
vipLevelUpBonusesRoutes.openapi(listVipLevelUpBonusesRoute, controller.listVipLevelUpBonuses as Handler);
vipLevelUpBonusesRoutes.openapi(createVipLevelUpBonusesRoute, controller.createVipLevelUpBonuses as Handler);

vipLevelUpBonusesRoutes.openapi(getVipLevelUpBonusesByIdRoute, controller.getVipLevelUpBonusesById as Handler);
vipLevelUpBonusesRoutes.openapi(updateVipLevelUpBonusesRoute, controller.updateVipLevelUpBonuses as Handler);
vipLevelUpBonusesRoutes.openapi(deleteVipLevelUpBonusesRoute, controller.deleteVipLevelUpBonuses as Handler);

export default vipLevelUpBonusesRoutes;
