
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  SettingsSchema,
  createSettingsSchema,
  updateSettingsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listSettingsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Settings'],
  summary: 'List all settingss',
  responses: {
    200: {
      description: 'Returns a list of settingss',
      content: {
        'application/json': {
          schema: z.array(SettingsSchema),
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

const createSettingsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Settings'],
  summary: 'Create a new settings',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createSettingsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created settings',
      content: {
        'application/json': {
          schema: SettingsSchema,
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

const getSettingsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Settings'],
  summary: 'Get a settings by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the settings',
      content: {
        'application/json': {
          schema: SettingsSchema,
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
      description: "Settings not found",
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

const updateSettingsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Settings'],
  summary: 'Update a settings by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateSettingsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated settings',
      content: {
        'application/json': {
          schema: SettingsSchema,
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
      description: "Settings not found",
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

const deleteSettingsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Settings'],
  summary: 'Delete a settings by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Settings deleted successfully',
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
      description: "Settings not found",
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
const settingsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
settingsRoutes.openapi(listSettingsRoute, controller.listSettings as Handler);
settingsRoutes.openapi(createSettingsRoute, controller.createSettings as Handler);

settingsRoutes.openapi(getSettingsByIdRoute, controller.getSettingsById as Handler);
settingsRoutes.openapi(updateSettingsRoute, controller.updateSettings as Handler);
settingsRoutes.openapi(deleteSettingsRoute, controller.deleteSettings as Handler);

export default settingsRoutes;
