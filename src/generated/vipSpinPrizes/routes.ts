
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  VipSpinPrizesSchema,
  createVipSpinPrizesSchema,
  updateVipSpinPrizesSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listVipSpinPrizesRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['VipSpinPrizes'],
  summary: 'List all vipSpinPrizess',
  responses: {
    200: {
      description: 'Returns a list of vipSpinPrizess',
      content: {
        'application/json': {
          schema: z.array(VipSpinPrizesSchema),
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

const createVipSpinPrizesRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['VipSpinPrizes'],
  summary: 'Create a new vipSpinPrizes',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createVipSpinPrizesSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created vipSpinPrizes',
      content: {
        'application/json': {
          schema: VipSpinPrizesSchema,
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

const getVipSpinPrizesByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['VipSpinPrizes'],
  summary: 'Get a vipSpinPrizes by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the vipSpinPrizes',
      content: {
        'application/json': {
          schema: VipSpinPrizesSchema,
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
      description: "VipSpinPrizes not found",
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

const updateVipSpinPrizesRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['VipSpinPrizes'],
  summary: 'Update a vipSpinPrizes by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateVipSpinPrizesSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated vipSpinPrizes',
      content: {
        'application/json': {
          schema: VipSpinPrizesSchema,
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
      description: "VipSpinPrizes not found",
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

const deleteVipSpinPrizesRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['VipSpinPrizes'],
  summary: 'Delete a vipSpinPrizes by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'VipSpinPrizes deleted successfully',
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
      description: "VipSpinPrizes not found",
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
const vipSpinPrizesRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
vipSpinPrizesRoutes.openapi(listVipSpinPrizesRoute, controller.listVipSpinPrizes as Handler);
vipSpinPrizesRoutes.openapi(createVipSpinPrizesRoute, controller.createVipSpinPrizes as Handler);

vipSpinPrizesRoutes.openapi(getVipSpinPrizesByIdRoute, controller.getVipSpinPrizesById as Handler);
vipSpinPrizesRoutes.openapi(updateVipSpinPrizesRoute, controller.updateVipSpinPrizes as Handler);
vipSpinPrizesRoutes.openapi(deleteVipSpinPrizesRoute, controller.deleteVipSpinPrizes as Handler);

export default vipSpinPrizesRoutes;
