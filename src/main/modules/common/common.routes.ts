import { createRouter } from '../../../app.v2';
import { generateRoutes as generateBannerRoutes } from './banner.router';
import { generateRoutes as generateHelpRoutes } from './help.router';
import { generateRoutes as generateKycRoutes } from './kyc.router';
import { generateRoutes as generatePreferenceRoutes } from './preference.router';
import { generateRoutes as generateSettingRoutes } from './setting.router';

const _common = createRouter();
export const common = _common.basePath('/common');
// generateRoutes
export const routes = [
    ...generateBannerRoutes(common),
    ...generateHelpRoutes(common),
    ...generateKycRoutes(common),
    ...generatePreferenceRoutes(common),
    ...generateSettingRoutes(common)
];
// routes.forEach((generator) => common.routes.push(generator(common)));