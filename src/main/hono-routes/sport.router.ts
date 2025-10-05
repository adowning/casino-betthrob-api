
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/sport.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

const sport = new OpenAPIHono();

const getSportsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Sport'],
  summary: 'Get Sports',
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

sport.openapi(getSportsRoute, controller.getSports as any);

const getSportListRoute = createRoute({
  method: 'get',
  path: '/list',
  tags: ['Sport'],
  summary: 'Get Sport List',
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

sport.openapi(getSportListRoute, controller.getSportList as any);

const updateSportRoute = createRoute({
  method: 'patch',
  path: '/:sportId',
  tags: ['Sport'],
  summary: 'Update Sport',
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

sport.openapi(updateSportRoute, controller.updateSport as any);

export default sport;
