
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/ag-callback.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

const ag-callback = new OpenAPIHono();

const verifySessionRoute = createRoute({
  method: 'post',
  path: '/verifySession',
  tags: ['Ag-callback'],
  summary: 'Verify Session',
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

ag-callback.openapi(verifySessionRoute, controller.verifySession as any);

const getBalanceRoute = createRoute({
  method: 'post',
  path: '/getBalance',
  tags: ['Ag-callback'],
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

ag-callback.openapi(getBalanceRoute, controller.getBalance as any);

const betRoute = createRoute({
  method: 'post',
  path: '/bet',
  tags: ['Ag-callback'],
  summary: 'Bet',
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

ag-callback.openapi(betRoute, controller.bet as any);

const winRoute = createRoute({
  method: 'post',
  path: '/win',
  tags: ['Ag-callback'],
  summary: 'Win',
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

ag-callback.openapi(winRoute, controller.win as any);

export default ag-callback;
