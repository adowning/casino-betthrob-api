
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  OtpsSchema,
  createOtpsSchema,
  updateOtpsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listOtpsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Otps'],
  summary: 'List all otpss',
  responses: {
    200: {
      description: 'Returns a list of otpss',
      content: {
        'application/json': {
          schema: z.array(OtpsSchema),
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

const createOtpsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Otps'],
  summary: 'Create a new otps',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createOtpsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created otps',
      content: {
        'application/json': {
          schema: OtpsSchema,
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

const getOtpsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Otps'],
  summary: 'Get a otps by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the otps',
      content: {
        'application/json': {
          schema: OtpsSchema,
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
      description: "Otps not found",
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

const updateOtpsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Otps'],
  summary: 'Update a otps by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateOtpsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated otps',
      content: {
        'application/json': {
          schema: OtpsSchema,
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
      description: "Otps not found",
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

const deleteOtpsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Otps'],
  summary: 'Delete a otps by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Otps deleted successfully',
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
      description: "Otps not found",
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
const otpsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
otpsRoutes.openapi(listOtpsRoute, controller.listOtps as Handler);
otpsRoutes.openapi(createOtpsRoute, controller.createOtps as Handler);

otpsRoutes.openapi(getOtpsByIdRoute, controller.getOtpsById as Handler);
otpsRoutes.openapi(updateOtpsRoute, controller.updateOtps as Handler);
otpsRoutes.openapi(deleteOtpsRoute, controller.deleteOtps as Handler);

export default otpsRoutes;
