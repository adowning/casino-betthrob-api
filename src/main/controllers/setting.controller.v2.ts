
import { groupBy } from 'lodash';
import { Context } from 'hono';
// utils
import catchAsyncV2 from '@utils/catchAsync.v2';
// service
import nowpayService from '@main/services/nowpay.service';
import currencyService from '@main/services/currency.service';
import bannerService from '@main/services/banner.service';

export const getDefaultData = catchAsyncV2(async (c: Context) => {
    const cryptoCurrencies = await nowpayService.getCurrencies();
    const currencies = await currencyService.getEnableCurrencies();
    const banners = await bannerService.getBanners();
    return c.json({ cryptoCurrencies: groupBy(cryptoCurrencies, 'network'), currencies, banners });
});
