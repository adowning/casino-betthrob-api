
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/notification.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

const notification = new OpenAPIHono();

const getNotifcationsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Notification'],
  summary: 'Get Notifcations',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

notification.openapi(getNotifcationsRoute, controller.getNotifcations as any);

const getNotifcationListRoute = createRoute({
  method: 'post',
  path: '/list',
  tags: ['Notification'],
  summary: 'Get Notifcation List',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

notification.openapi(getNotifcationListRoute, controller.getNotifcationList as any);

const readNotifcationRoute = createRoute({
  method: 'patch',
  path: '/read/:notificationId',
  tags: ['Notification'],
  summary: 'Read Notifcation',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

notification.openapi(readNotifcationRoute, controller.readNotifcation as any);

const deleteMarkNotifcationRoute = createRoute({
  method: 'patch',
  path: '/delete/:notificationId',
  tags: ['Notification'],
  summary: 'Delete Mark Notifcation',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

notification.openapi(deleteMarkNotifcationRoute, controller.deleteMarkNotifcation as any);

const getNotifcationRoute = createRoute({
  method: 'get',
  path: '/:notificationId',
  tags: ['Notification'],
  summary: 'Get Notifcation',
  responses: {
    200: {
      description: 'Success',
    },
    400: {
      description: 'Bad Request',
      content: { 'application/json': { schema: ErrorSchema } },
    },
    500: {
      description: 'Internal Server Error',
      content: { 'application/json': { schema: ErrorSchema } },
    },
  },
});

notification.openapi(getNotifcationRoute, controller.getNotifcation as any);

export default notification;
