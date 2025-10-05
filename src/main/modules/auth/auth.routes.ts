import { createRouter } from '../../../app.v2';
import { generateRoutes } from './auth.router';
import { generateRoutes as generateVerifyRoutes } from './verify.router';

const _auth = createRouter();
export const auth = _auth.basePath('/auth');
// generateRoutes
export const routes = [
    ...generateRoutes(auth),
    ...generateVerifyRoutes(auth)
];