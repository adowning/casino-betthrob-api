
import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';

// auth
import affiliateAuthV2 from '@middlewares/affiliate-auth.v2';

// zod
import VSchema from '@main/validators/affiliate.zod';

// controller
import {
    updatePassword,
    updateAffiliate,
    referralCount,
    getDashboard,
    getDashboardAnalysis,
    getDashboardChildren,
    getChildrenAffiliate,
    getAffiliateUsers,
    getTreeAffiliate,
    getCommission,
    updateCommission
} from '@main/controllers/affiliate.controller.v2';

const affiliate = new Hono();

affiliate.use('*', affiliateAuthV2);

affiliate.put('/', zValidator('json', VSchema.updateAffiliate), updateAffiliate);
affiliate.get('/referral-count', referralCount);
affiliate.get('/dashboard', getDashboard);
affiliate.post('/dashboard/analysis', getDashboardAnalysis);
affiliate.post('/dashboard/children', getDashboardChildren);
affiliate.post('/children', getChildrenAffiliate);
affiliate.post('/users', getAffiliateUsers);
affiliate.get('/commission', getCommission);
affiliate.put('/commission', updateCommission);
affiliate.get('/tree-affiliates', getTreeAffiliate);
affiliate.patch('/password', zValidator('json', VSchema.updatePassword), updatePassword);

export default affiliate;
