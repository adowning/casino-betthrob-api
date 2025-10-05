
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/user.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

export const createUserRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['User'],
  summary: 'Create User',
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

export const getUserCountRoute = createRoute({
  method: 'get',
  path: '/users-count',
  tags: ['User'],
  summary: 'Get User Count',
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

export const createUsersRoute = createRoute({
  method: 'post',
  path: '/get-users',
  tags: ['User'],
  summary: 'Get Users',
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

export const blockUserRoute = createRoute({
  method: 'patch',
  path: '/block',
  tags: ['User'],
  summary: 'Block User',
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

export const updateAdminPasswordRoute = createRoute({
  method: 'post',
  path: '/admin-password',
  tags: ['User'],
  summary: 'Update Admin Password',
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

export const getUserRoute = createRoute({
  method: 'get',
  path: '/:userId',
  tags: ['User'],
  summary: 'Get User',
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

export const updatePasswordRoute = createRoute({
  method: 'patch',
  path: '/:userId/password',
  tags: ['User'],
  summary: 'Update Password',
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

export const generateRoutes = function (router: any) {
  router.openapi(createUserRoute, controller.createUser as any);
  router.openapi(getUserCountRoute, controller.getUserCount as any);
  router.openapi(createUsersRoute, controller.getUsers as any);
  router.openapi(blockUserRoute, controller.blockUser as any);
  router.openapi(updateAdminPasswordRoute, controller.updateAdminPassword as any);
  router.openapi(getUserRoute, controller.getUser as any);
  router.openapi(updatePasswordRoute, controller.updatePassword as any);
  return router.routes;
};
