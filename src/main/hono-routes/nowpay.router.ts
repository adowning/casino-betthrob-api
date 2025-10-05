
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/nowpay.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

const nowpay = new OpenAPIHono();

const loadCurrencyRoute = createRoute({
  method: 'get',
  path: '/get-currency',
  tags: ['Nowpay'],
  summary: 'Load Currency',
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

nowpay.openapi(loadCurrencyRoute, controller.loadCurrency as any);

const getCurrencyRoute = createRoute({
  method: 'get',
  path: '/currency',
  tags: ['Nowpay'],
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

nowpay.openapi(getCurrencyRoute, controller.getCurrency as any);

const createPaymentRoute = createRoute({
  method: 'post',
  path: '/deposit',
  tags: ['Nowpay'],
  summary: 'Create Payment',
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

nowpay.openapi(createPaymentRoute, controller.createPayment as any);

const depositCallbackRoute = createRoute({
  method: 'post',
  path: '/deposit-callback',
  tags: ['Nowpay'],
  summary: 'Deposit Callback',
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

nowpay.openapi(depositCallbackRoute, controller.depositCallback as any);

const withdrawCallbackRoute = createRoute({
  method: 'post',
  path: '/withdraw-callback',
  tags: ['Nowpay'],
  summary: 'Withdraw Callback',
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

nowpay.openapi(withdrawCallbackRoute, controller.withdrawCallback as any);

const getWithdrawableCurrencyRoute = createRoute({
  method: 'post',
  path: '/get-withdraw-currency',
  tags: ['Nowpay'],
  summary: 'Get Withdrawable Currency',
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

nowpay.openapi(getWithdrawableCurrencyRoute, controller.getWithdrawableCurrency as any);

const updateＣurrencyRoute = createRoute({
  method: 'patch',
  path: '/status/:currencyId',
  tags: ['Nowpay'],
  summary: 'UpdateＣurrency',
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

nowpay.openapi(updateＣurrencyRoute, controller.updateＣurrency as any);

const updateNowpayCurrencyRoute = createRoute({
  method: 'patch',
  path: '/:nowpayId',
  tags: ['Nowpay'],
  summary: 'Update Nowpay Currency',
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

nowpay.openapi(updateNowpayCurrencyRoute, controller.updateNowpayCurrency as any);

export default nowpay;
