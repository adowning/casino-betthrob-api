
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/ag-pay.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

const ag-pay = new OpenAPIHono();

const agPayinRoute = createRoute({
  method: 'post',
  path: '/deposit',
  tags: ['Ag-pay'],
  summary: 'Ag Payin',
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

ag-pay.openapi(agPayinRoute, controller.agPayin as any);

const agpayinCallbackRoute = createRoute({
  method: 'post',
  path: '/payin-callback',
  tags: ['Ag-pay'],
  summary: 'Agpayin Callback',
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

ag-pay.openapi(agpayinCallbackRoute, controller.agpayinCallback as any);

const agpayoutCallbackRoute = createRoute({
  method: 'post',
  path: '/payout-callback',
  tags: ['Ag-pay'],
  summary: 'Agpayout Callback',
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

ag-pay.openapi(agpayoutCallbackRoute, controller.agpayoutCallback as any);

export default ag-pay;
