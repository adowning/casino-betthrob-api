
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  NowpayDepositLogsSchema,
  createNowpayDepositLogsSchema,
  updateNowpayDepositLogsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listNowpayDepositLogsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['NowpayDepositLogs'],
  summary: 'List all nowpayDepositLogss',
  responses: {
    200: {
      description: 'Returns a list of nowpayDepositLogss',
      content: {
        'application/json': {
          schema: z.array(NowpayDepositLogsSchema),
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

const createNowpayDepositLogsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['NowpayDepositLogs'],
  summary: 'Create a new nowpayDepositLogs',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createNowpayDepositLogsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created nowpayDepositLogs',
      content: {
        'application/json': {
          schema: NowpayDepositLogsSchema,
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

const getNowpayDepositLogsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['NowpayDepositLogs'],
  summary: 'Get a nowpayDepositLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the nowpayDepositLogs',
      content: {
        'application/json': {
          schema: NowpayDepositLogsSchema,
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
      description: "NowpayDepositLogs not found",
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

const updateNowpayDepositLogsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['NowpayDepositLogs'],
  summary: 'Update a nowpayDepositLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateNowpayDepositLogsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated nowpayDepositLogs',
      content: {
        'application/json': {
          schema: NowpayDepositLogsSchema,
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
      description: "NowpayDepositLogs not found",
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

const deleteNowpayDepositLogsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['NowpayDepositLogs'],
  summary: 'Delete a nowpayDepositLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'NowpayDepositLogs deleted successfully',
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
      description: "NowpayDepositLogs not found",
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
const nowpayDepositLogsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
nowpayDepositLogsRoutes.openapi(listNowpayDepositLogsRoute, controller.listNowpayDepositLogs as Handler);
nowpayDepositLogsRoutes.openapi(createNowpayDepositLogsRoute, controller.createNowpayDepositLogs as Handler);

nowpayDepositLogsRoutes.openapi(getNowpayDepositLogsByIdRoute, controller.getNowpayDepositLogsById as Handler);
nowpayDepositLogsRoutes.openapi(updateNowpayDepositLogsRoute, controller.updateNowpayDepositLogs as Handler);
nowpayDepositLogsRoutes.openapi(deleteNowpayDepositLogsRoute, controller.deleteNowpayDepositLogs as Handler);

export default nowpayDepositLogsRoutes;
