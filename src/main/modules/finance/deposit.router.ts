
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/deposit.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

// const deposit = new OpenAPIHono();

export const getPendingDepositRoute = createRoute({
  method: 'get',
  path: '/pending',
  tags: ['Deposit'],
  summary: 'Get Pending Deposit',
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

// deposit.openapi(getPendingDepositRoute, controller.getPendingDeposit as any);

export const cancelDepositRoute = createRoute({
  method: 'patch',
  path: '/cancel',
  tags: ['Deposit'],
  summary: 'Cancel Deposit',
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

// deposit.openapi(cancelDepositRoute, controller.cancelDeposit as any);

export const createDepositsRoute = createRoute({
  method: 'post',
  path: '/list',
  tags: ['Deposit'],
  summary: 'Get Deposits',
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

// deposit.openapi(getDepositsRoute, controller.getDeposits as any);

export const createDepositItemRoute = createRoute({
  method: 'post',
  path: '/item',
  tags: ['Deposit'],
  summary: 'Get Deposit Item',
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

// deposit.openapi(getDepositItemRoute, controller.getDepositItem as any);

export const adminDepositRoute = createRoute({
  method: 'post',
  path: '/admin-deposit',
  tags: ['Deposit'],
  summary: 'Admin Deposit',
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

// deposit.openapi(adminDepositRoute, controller.adminDeposit as any);

export const generateRoutes = function (router: any) {
  router.openapi(getPendingDepositRoute, controller.getPendingDeposit as any);
  router.openapi(cancelDepositRoute, controller.cancelDeposit as any);
  router.openapi(createDepositsRoute, controller.getDeposits as any);
  router.openapi(createDepositItemRoute, controller.getDepositItem as any);
  router.openapi(adminDepositRoute, controller.adminDeposit as any);
  return router.routes;
};

// export default deposit;
