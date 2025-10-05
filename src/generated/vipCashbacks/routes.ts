
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  VipCashbacksSchema,
  createVipCashbacksSchema,
  updateVipCashbacksSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listVipCashbacksRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['VipCashbacks'],
  summary: 'List all vipCashbackss',
  responses: {
    200: {
      description: 'Returns a list of vipCashbackss',
      content: {
        'application/json': {
          schema: z.array(VipCashbacksSchema),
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

const createVipCashbacksRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['VipCashbacks'],
  summary: 'Create a new vipCashbacks',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createVipCashbacksSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created vipCashbacks',
      content: {
        'application/json': {
          schema: VipCashbacksSchema,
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

const getVipCashbacksByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['VipCashbacks'],
  summary: 'Get a vipCashbacks by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the vipCashbacks',
      content: {
        'application/json': {
          schema: VipCashbacksSchema,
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
      description: "VipCashbacks not found",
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

const updateVipCashbacksRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['VipCashbacks'],
  summary: 'Update a vipCashbacks by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateVipCashbacksSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated vipCashbacks',
      content: {
        'application/json': {
          schema: VipCashbacksSchema,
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
      description: "VipCashbacks not found",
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

const deleteVipCashbacksRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['VipCashbacks'],
  summary: 'Delete a vipCashbacks by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'VipCashbacks deleted successfully',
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
      description: "VipCashbacks not found",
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
const vipCashbacksRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
vipCashbacksRoutes.openapi(listVipCashbacksRoute, controller.listVipCashbacks as Handler);
vipCashbacksRoutes.openapi(createVipCashbacksRoute, controller.createVipCashbacks as Handler);

vipCashbacksRoutes.openapi(getVipCashbacksByIdRoute, controller.getVipCashbacksById as Handler);
vipCashbacksRoutes.openapi(updateVipCashbacksRoute, controller.updateVipCashbacks as Handler);
vipCashbacksRoutes.openapi(deleteVipCashbacksRoute, controller.deleteVipCashbacks as Handler);

export default vipCashbacksRoutes;
