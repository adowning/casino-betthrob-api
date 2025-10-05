
import { createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/verify.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

export const sendEmailCodeRoute = createRoute({
  method: 'post',
  path: '/email-verify',
  tags: ['Verify'],
  summary: 'Send Email Code',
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

export const resendEmailCodeRoute = createRoute({
  method: 'post',
  path: '/email-resend',
  tags: ['Verify'],
  summary: 'Resend Email Code',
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

export const emailCodeVerifyRoute = createRoute({
  method: 'post',
  path: '/email-code',
  tags: ['Verify'],
  summary: 'Email Code Verify',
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

export const resetPasswordRoute = createRoute({
  method: 'post',
  path: '/resetpassword',
  tags: ['Verify'],
  summary: 'Reset Password',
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
  router.openapi(sendEmailCodeRoute, controller.sendEmailCode as any);
  router.openapi(resendEmailCodeRoute, controller.resendEmailCode as any);
  router.openapi(emailCodeVerifyRoute, controller.emailCodeVerify as any);
  router.openapi(resetPasswordRoute, controller.resetPassword as any);
  return router.routes;
};
