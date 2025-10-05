
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  ReferralCodesSchema,
  createReferralCodesSchema,
  updateReferralCodesSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listReferralCodesRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['ReferralCodes'],
  summary: 'List all referralCodess',
  responses: {
    200: {
      description: 'Returns a list of referralCodess',
      content: {
        'application/json': {
          schema: z.array(ReferralCodesSchema),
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

const createReferralCodesRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['ReferralCodes'],
  summary: 'Create a new referralCodes',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createReferralCodesSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created referralCodes',
      content: {
        'application/json': {
          schema: ReferralCodesSchema,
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

const getReferralCodesByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['ReferralCodes'],
  summary: 'Get a referralCodes by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the referralCodes',
      content: {
        'application/json': {
          schema: ReferralCodesSchema,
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
      description: "ReferralCodes not found",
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

const updateReferralCodesRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['ReferralCodes'],
  summary: 'Update a referralCodes by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateReferralCodesSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated referralCodes',
      content: {
        'application/json': {
          schema: ReferralCodesSchema,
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
      description: "ReferralCodes not found",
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

const deleteReferralCodesRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['ReferralCodes'],
  summary: 'Delete a referralCodes by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'ReferralCodes deleted successfully',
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
      description: "ReferralCodes not found",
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
const referralCodesRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
referralCodesRoutes.openapi(listReferralCodesRoute, controller.listReferralCodes as Handler);
referralCodesRoutes.openapi(createReferralCodesRoute, controller.createReferralCodes as Handler);

referralCodesRoutes.openapi(getReferralCodesByIdRoute, controller.getReferralCodesById as Handler);
referralCodesRoutes.openapi(updateReferralCodesRoute, controller.updateReferralCodes as Handler);
referralCodesRoutes.openapi(deleteReferralCodesRoute, controller.deleteReferralCodes as Handler);

export default referralCodesRoutes;
