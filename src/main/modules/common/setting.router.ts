
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/setting.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

// const setting = new OpenAPIHono();

export const getDefaultDataRoute = createRoute({
  method: 'get',
  path: '/site',
  tags: ['Setting'],
  summary: 'Get Default Data',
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

// setting.openapi(getDefaultDataRoute, controller.getDefaultData as any);

export const generateRoutes = function (router: any) {
  router.openapi(getDefaultDataRoute, controller.getDefaultData as any);
  return router.routes;
};

// export default setting;
