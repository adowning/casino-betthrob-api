import { relations } from 'drizzle-orm';
import { bonuses } from './bonuses';
import { playerBonuses } from './player-bonuses';

export const bonusesRelations = relations(bonuses, (helpers) => ({ player_bonuses: helpers.many(playerBonuses, { relationName: 'bonusesToplayer_bonuses' }) }));