import { relations } from 'drizzle-orm';
import { affiliateLogs } from './affiliate-logs';
import { affiliates } from './affiliates';

export const affiliateLogsRelations = relations(affiliateLogs, (helpers) => ({ affiliates_affiliate_logs_child_idToaffiliates: helpers.one(affiliates, { relationName: 'affiliate_logs_child_idToaffiliates', fields: [ affiliateLogs.child_id ], references: [ affiliates.id ] }), affiliates_affiliate_logs_invitor_idToaffiliates: helpers.one(affiliates, { relationName: 'affiliate_logs_invitor_idToaffiliates', fields: [ affiliateLogs.invitor_id ], references: [ affiliates.id ] }) }));