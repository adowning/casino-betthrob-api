
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import {
  NotificationsSchema,
  createNotificationsSchema,
  updateNotificationsSchema,
} from './schema';
import * as controller from './controller'; // Import controller
import type { Handler } from 'hono';

// Define ErrorSchema locally for OpenAPI responses
const ErrorSchema = z.object({
  error: z.string(),
});


// --- Route Definitions ---
const listNotificationsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Notifications'],
  summary: 'List all notificationss',
  responses: {
    200: {
      description: 'Returns a list of notificationss',
      content: {
        'application/json': {
          schema: z.array(NotificationsSchema),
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

const createNotificationsRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Notifications'],
  summary: 'Create a new notifications',
  request: {
    body: {
      content: {
        'application/json': {
          schema: createNotificationsSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Returns the created notifications',
      content: {
        'application/json': {
          schema: NotificationsSchema,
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

const getNotificationsByIdRoute = createRoute({
  method: 'get',
  path: '/{id}',
  tags: ['Notifications'],
  summary: 'Get a notifications by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: {
      description: 'Returns the notifications',
      content: {
        'application/json': {
          schema: NotificationsSchema,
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
      description: "Notifications not found",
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

const updateNotificationsRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Notifications'],
  summary: 'Update a notifications by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
    body: {
      content: {
        'application/json': {
          schema: updateNotificationsSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Returns the updated notifications',
      content: {
        'application/json': {
          schema: NotificationsSchema,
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
      description: "Notifications not found",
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

const deleteNotificationsRoute = createRoute({
  method: 'delete',
  path: '/{id}',
  tags: ['Notifications'],
  summary: 'Delete a notifications by ID',
  request: {
    params: z.object({
      id: z.string(), // Use dynamic ID type
    }),
  },
  responses: {
    200: { // Consider 204 No Content if not returning the object
      description: 'Notifications deleted successfully',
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
      description: "Notifications not found",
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
const notificationsRoutes = new OpenAPIHono();

// Register routes using app.openapi()
// We need to use type casting to ensure compatibility between the OpenAPI route definitions
// and the actual controller responses, especially for fields like JSON that can have various formats
notificationsRoutes.openapi(listNotificationsRoute, controller.listNotifications as Handler);
notificationsRoutes.openapi(createNotificationsRoute, controller.createNotifications as Handler);

notificationsRoutes.openapi(getNotificationsByIdRoute, controller.getNotificationsById as Handler);
notificationsRoutes.openapi(updateNotificationsRoute, controller.updateNotifications as Handler);
notificationsRoutes.openapi(deleteNotificationsRoute, controller.deleteNotifications as Handler);

export default notificationsRoutes;
