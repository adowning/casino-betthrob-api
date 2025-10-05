
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import * as controller from '@main/controllers/affiliate.controller';

const ErrorSchema = z.object({
  error: z.string(),
});

export const updateAffiliateRoute = createRoute({
  method: 'put',
  path: '/',
  tags: ['Affiliate'],
  summary: 'Update Affiliate',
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

export const referralCountRoute = createRoute({
  method: 'get',
  path: '/referral-count',
  tags: ['Affiliate'],
  summary: 'Referral Count',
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

export const getDashboardRoute = createRoute({
  method: 'get',
  path: '/dashboard',
  tags: ['Affiliate'],
  summary: 'Get Dashboard',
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

export const createDashboardAnalysisRoute = createRoute({
  method: 'post',
  path: '/dashboard/analysis',
  tags: ['Affiliate'],
  summary: 'Get Dashboard Analysis',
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

export const createDashboardChildrenRoute = createRoute({
  method: 'post',
  path: '/dashboard/children',
  tags: ['Affiliate'],
  summary: 'Get Dashboard Children',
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

export const createChildrenAffiliateRoute = createRoute({
  method: 'post',
  path: '/children',
  tags: ['Affiliate'],
  summary: 'Get Children Affiliate',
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

export const createAffiliateUsersRoute = createRoute({
  method: 'post',
  path: '/users',
  tags: ['Affiliate'],
  summary: 'Get Affiliate Users',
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

export const getCommissionRoute = createRoute({
  method: 'get',
  path: '/commission',
  tags: ['Affiliate'],
  summary: 'Get Commission',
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

export const getTreeAffiliateRoute = createRoute({
  method: 'get',
  path: '/tree-affiliates',
  tags: ['Affiliate'],
  summary: 'Get Tree Affiliate',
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

export const updatePasswordRoute = createRoute({
  method: 'patch',
  path: '/password',
  tags: ['Affiliate'],
  summary: 'Update Password',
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
    router.openapi(updateAffiliateRoute, controller.updateAffiliate as any);
    router.openapi(referralCountRoute, controller.referralCount as any);
    router.openapi(getDashboardRoute, controller.getDashboard as any);
    router.openapi(createDashboardAnalysisRoute, controller.getDashboardAnalysis as any);
    router.openapi(createDashboardChildrenRoute, controller.getDashboardChildren as any);
    router.openapi(createChildrenAffiliateRoute, controller.getChildrenAffiliate as any);
    router.openapi(createAffiliateUsersRoute, controller.getAffiliateUsers as any);
    router.openapi(getCommissionRoute, controller.getCommission as any);
    router.openapi(getTreeAffiliateRoute, controller.getTreeAffiliate as any);
    router.openapi(updatePasswordRoute, controller.updatePassword as any);
    return router.routes;
};
