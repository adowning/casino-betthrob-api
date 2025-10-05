
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  AffiliateLogsSchema,
  createAffiliateLogsSchema,
  updateAffiliateLogsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listAffiliateLogsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['AffiliateLogs'],
  summary: 'List all affiliateLogss',
  responses: {
    200: {
      description: 'Returns a list of affiliateLogss',
      content: {
        'application/json': {
          schema: z.array(AffiliateLogsSchema),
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

const createAffiliateLogsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['AffiliateLogs'],
  summary: 'Create a new affiliateLogs',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createAffiliateLogsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created affiliateLogs',
      content: {
        'application/json': {
          schema: AffiliateLogsSchema,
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

const getAffiliateLogsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['AffiliateLogs'],
  summary: 'Get a affiliateLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the affiliateLogs',
      content: {
        'application/json': {
          schema: AffiliateLogsSchema,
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
      description: "AffiliateLogs not found",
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

const updateAffiliateLogsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['AffiliateLogs'],
  summary: 'Update a affiliateLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateAffiliateLogsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated affiliateLogs',
      content: {
        'application/json': {
          schema: AffiliateLogsSchema,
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
      description: "AffiliateLogs not found",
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

const deleteAffiliateLogsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['AffiliateLogs'],
  summary: 'Delete a affiliateLogs by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'AffiliateLogs deleted successfully',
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
      description: "AffiliateLogs not found",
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
const affiliateLogsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
affiliateLogsRoutes.openapi(listAffiliateLogsRoute, controller.listAffiliateLogs as Handler);
affiliateLogsRoutes.openapi(createAffiliateLogsRoute, controller.createAffiliateLogs as Handler);

affiliateLogsRoutes.openapi(getAffiliateLogsByIdRoute, controller.getAffiliateLogsById as Handler);
affiliateLogsRoutes.openapi(updateAffiliateLogsRoute, controller.updateAffiliateLogs as Handler);
affiliateLogsRoutes.openapi(deleteAffiliateLogsRoute, controller.deleteAffiliateLogs as Handler);

export default affiliateLogsRoutes;
