import { relations } from 'drizzle-orm';
import { playerBonuses } from './player-bonuses';
import { bonuses } from './bonuses';
import { users } from './users';

export const playerBonusesRelations = relations(playerBonuses, (helpers) => ({ bonuses: helpers.one(bonuses, { relationName: 'bonusesToplayer_bonuses', fields: [ playerBonuses.bonus_id ], references: [ bonuses.id ] }), users: helpers.one(users, { relationName: 'player_bonusesTousers', fields: [ playerBonuses.user_id ], references: [ users.id ] }) }));