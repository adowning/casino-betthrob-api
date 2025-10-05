
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/currency.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

export const getCurrenciesRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Currency'],
  summary: 'Get Currencies',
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

export const getEnableCurrenciesRoute = createRoute({
  method: 'get',
  path: '/list',
  tags: ['Currency'],
  summary: 'Get Enable Currencies',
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

export const getCurrencyRoute = createRoute({
  method: 'get',
  path: '/:currencyId',
  tags: ['Currency'],
  summary: 'Get Currency',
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

export function generateRoutes(router: any) {
  router.openapi(getCurrenciesRoute, controller.getCurrencies as any);
  router.openapi(getEnableCurrenciesRoute, controller.getEnableCurrencies as any);
  router.openapi(getCurrencyRoute, controller.getCurrency as any);
  return router.routes;
}
