import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/transaction.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

export const createTransactionListRoute = createRoute({
  method: 'post',
  path: '/list',
  tags: ['Transaction'],
  summary: 'Get Transaction List',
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

export const createBetTransactionListRoute = createRoute({
  method: 'post',
  path: '/bet',
  tags: ['Transaction'],
  summary: 'Get Transaction List',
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
  router.openapi(createTransactionListRoute, controller.getTransactionList as any);
  router.openapi(createBetTransactionListRoute, controller.getTransactionList as any);
  return router.routes;
};