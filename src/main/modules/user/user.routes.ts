import { createRouter } from '../../../app.v2';
import { generateRoutes as generateUserRoutes } from './user.router';
import { generateRoutes as generatePlayerRoutes } from './player.router';
import { generateRoutes as generateAffiliateRoutes } from './affiliate.router';

const _user = createRouter();
export const user = _user.basePath('/user');
// generateRoutes
export const routes = [
    ...generateUserRoutes(user),
    ...generatePlayerRoutes(user),
    ...generateAffiliateRoutes(user)
];
// routes.forEach((generator) => user.routes.push(generator(vip)));