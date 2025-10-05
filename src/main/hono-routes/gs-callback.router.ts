
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/gs-callback.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

const gs-callback = new OpenAPIHono();

const getBalanceRoute = createRoute({
  method: 'post',
  path: '/seamless/balance',
  tags: ['Gs-callback'],
  summary: 'Get Balance',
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

gs-callback.openapi(getBalanceRoute, controller.getBalance as any);

const withdrawRoute = createRoute({
  method: 'post',
  path: '/seamless/withdraw',
  tags: ['Gs-callback'],
  summary: 'Withdraw',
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

gs-callback.openapi(withdrawRoute, controller.withdraw as any);

const depositRoute = createRoute({
  method: 'post',
  path: '/seamless/deposit',
  tags: ['Gs-callback'],
  summary: 'Deposit',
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

gs-callback.openapi(depositRoute, controller.deposit as any);

const pushBetDataRoute = createRoute({
  method: 'post',
  path: '/seamless/pushbetdata',
  tags: ['Gs-callback'],
  summary: 'Push Bet Data',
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

gs-callback.openapi(pushBetDataRoute, controller.pushBetData as any);

export default gs-callback;
