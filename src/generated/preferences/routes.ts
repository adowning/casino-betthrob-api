
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  PreferencesSchema,
  createPreferencesSchema,
  updatePreferencesSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listPreferencesRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Preferences'],
  summary: 'List all preferencess',
  responses: {
    200: {
      description: 'Returns a list of preferencess',
      content: {
        'application/json': {
          schema: z.array(PreferencesSchema),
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

const createPreferencesRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Preferences'],
  summary: 'Create a new preferences',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createPreferencesSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created preferences',
      content: {
        'application/json': {
          schema: PreferencesSchema,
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

const getPreferencesByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Preferences'],
  summary: 'Get a preferences by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the preferences',
      content: {
        'application/json': {
          schema: PreferencesSchema,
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
      description: "Preferences not found",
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

const updatePreferencesRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Preferences'],
  summary: 'Update a preferences by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updatePreferencesSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated preferences',
      content: {
        'application/json': {
          schema: PreferencesSchema,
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
      description: "Preferences not found",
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

const deletePreferencesRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Preferences'],
  summary: 'Delete a preferences by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Preferences deleted successfully',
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
      description: "Preferences not found",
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
const preferencesRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
preferencesRoutes.openapi(listPreferencesRoute, controller.listPreferences as Handler);
preferencesRoutes.openapi(createPreferencesRoute, controller.createPreferences as Handler);

preferencesRoutes.openapi(getPreferencesByIdRoute, controller.getPreferencesById as Handler);
preferencesRoutes.openapi(updatePreferencesRoute, controller.updatePreferences as Handler);
preferencesRoutes.openapi(deletePreferencesRoute, controller.deletePreferences as Handler);

export default preferencesRoutes;
