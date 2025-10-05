import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/help.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

export const getHelpsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Help'],
  summary: 'Get Helps',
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

export const getHelpListRoute = createRoute({
  method: 'get',
  path: '/list',
  tags: ['Help'],
  summary: 'Get Help List',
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

export const updateHelpRoute = createRoute({
  method: 'patch',
  path: '/:helpId',
  tags: ['Help'],
  summary: 'Update Help',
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
  router.openapi(getHelpsRoute, controller.getHelps as any);
  router.openapi(getHelpListRoute, controller.getHelpList as any);
  router.openapi(updateHelpRoute, controller.updateHelp as any);
  return router.routes;
};