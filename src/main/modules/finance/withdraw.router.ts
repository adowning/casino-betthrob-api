
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/withdraw.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

const createWithdrawRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Withdraw'],
  summary: 'Create Withdraw',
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

const getPendingWithdawRoute = createRoute({
  method: 'get',
  path: '/pending',
  tags: ['Withdraw'],
  summary: 'Get Pending Withdaw',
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

const getWithdrawsRoute = createRoute({
  method: 'post',
  path: '/list',
  tags: ['Withdraw'],
  summary: 'Get Withdraws',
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

const getWithdrawItemRoute = createRoute({
  method: 'post',
  path: '/item',
  tags: ['Withdraw'],
  summary: 'Get Withdraw Item',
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

const approveWithdrawRoute = createRoute({
  method: 'post',
  path: '/approve',
  tags: ['Withdraw'],
  summary: 'Approve Withdraw',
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

const declineWithdrawRoute = createRoute({
  method: 'post',
  path: '/decline',
  tags: ['Withdraw'],
  summary: 'Decline Withdraw',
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

const adminWithdrawRoute = createRoute({
  method: 'post',
  path: '/admin-withdraw',
  tags: ['Withdraw'],
  summary: 'Admin Withdraw',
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
  router.openapi(createWithdrawRoute, controller.createWithdraw as any);
  router.openapi(getPendingWithdawRoute, controller.getPendingWithdaw as any);
  router.openapi(getWithdrawsRoute, controller.getWithdraws as any);
  router.openapi(getWithdrawItemRoute, controller.getWithdrawItem as any);
  router.openapi(approveWithdrawRoute, controller.approveWithdraw as any);
  router.openapi(declineWithdrawRoute, controller.declineWithdraw as any);
  router.openapi(adminWithdrawRoute, controller.adminWithdraw as any);
  return router.routes;
};
