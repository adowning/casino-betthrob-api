import { relations } from 'drizzle-orm';
import { affiliates } from './affiliates';
import { affiliateLogs } from './affiliate-logs';

export const affiliatesRelations = relations(affiliates, (helpers) => ({ affiliate_logs_affiliate_logs_child_idToaffiliates: helpers.many(affiliateLogs, { relationName: 'affiliate_logs_child_idToaffiliates' }), affiliate_logs_affiliate_logs_invitor_idToaffiliates: helpers.many(affiliateLogs, { relationName: 'affiliate_logs_invitor_idToaffiliates' }), affiliates: helpers.one(affiliates, { relationName: 'affiliatesToaffiliates', fields: [ affiliates.parent_id ], references: [ affiliates.id ] }), other_affiliates: helpers.many(affiliates, { relationName: 'affiliatesToaffiliates' }) }));