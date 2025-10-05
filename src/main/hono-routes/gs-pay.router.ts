
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/gs-pay.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

const gs-pay = new OpenAPIHono();

const gsDepositRoute = createRoute({
  method: 'post',
  path: '/deposit',
  tags: ['Gs-pay'],
  summary: 'Gs Deposit',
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

gs-pay.openapi(gsDepositRoute, controller.gsDeposit as any);

const gsDepositCallbackRoute = createRoute({
  method: 'post',
  path: '/deposit-callback',
  tags: ['Gs-pay'],
  summary: 'Gs Deposit Callback',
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

gs-pay.openapi(gsDepositCallbackRoute, controller.gsDepositCallback as any);

const gsWithdrawCallbackRoute = createRoute({
  method: 'post',
  path: '/withdraw-callback',
  tags: ['Gs-pay'],
  summary: 'Gs Withdraw Callback',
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

gs-pay.openapi(gsWithdrawCallbackRoute, controller.gsWithdrawCallback as any);

export default gs-pay;
