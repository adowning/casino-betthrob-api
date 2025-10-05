
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  CasinoLogsSchema,
  createCasinoLogsSchema,
  updateCasinoLogsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listCasinoLogsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['CasinoLogs'],
  summary: 'List all casinoLogss',
  responses: {
    200: {
      description: 'Returns a list of casinoLogss',
      content: {
        'application/json': {
          schema: z.array(CasinoLogsSchema),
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

const createCasinoLogsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['CasinoLogs'],
  summary: 'Create a new casinoLogs',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createCasinoLogsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created casinoLogs',
      content: {
        'application/json': {
          schema: CasinoLogsSchema,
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

const getCasinoLogsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['CasinoLogs'],
  summary: 'Get a casinoLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the casinoLogs',
      content: {
        'application/json': {
          schema: CasinoLogsSchema,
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
      description: "CasinoLogs not found",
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

const updateCasinoLogsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['CasinoLogs'],
  summary: 'Update a casinoLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateCasinoLogsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated casinoLogs',
      content: {
        'application/json': {
          schema: CasinoLogsSchema,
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
      description: "CasinoLogs not found",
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

const deleteCasinoLogsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['CasinoLogs'],
  summary: 'Delete a casinoLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'CasinoLogs deleted successfully',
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
      description: "CasinoLogs not found",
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
const casinoLogsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
casinoLogsRoutes.openapi(listCasinoLogsRoute, controller.listCasinoLogs as Handler);
casinoLogsRoutes.openapi(createCasinoLogsRoute, controller.createCasinoLogs as Handler);

casinoLogsRoutes.openapi(getCasinoLogsByIdRoute, controller.getCasinoLogsById as Handler);
casinoLogsRoutes.openapi(updateCasinoLogsRoute, controller.updateCasinoLogs as Handler);
casinoLogsRoutes.openapi(deleteCasinoLogsRoute, controller.deleteCasinoLogs as Handler);

export default casinoLogsRoutes;
