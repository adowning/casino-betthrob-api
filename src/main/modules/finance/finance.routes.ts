import { createRouter } from '../../../app.v2';
import { generateRoutes as generateCurrencyRoutes } from './currency.router';
import { generateRoutes as generateDepositRoutes } from './deposit.router';
import { generateRoutes as generateTransactionRoutes } from './transaction.router';
import { generateRoutes as generateWithdrawRoutes } from './withdraw.router';

const _finance = createRouter();
export const finance = _finance.basePath('/vip');
// generateRoutes
export const routes = [
    ...generateCurrencyRoutes(finance),
    ...generateDepositRoutes(finance),
    ...generateTransactionRoutes(finance),
    ...generateWithdrawRoutes(finance)
    //     ...currency.routes,
    //     ...deposit.routes,
    //     ...transaction.routes,
    //     ...withdraw.routes
];
// routes.forEach((generator) => finance.routes.push(generator(finance));
