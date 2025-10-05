
import { Context } from 'hono';
// utils
import catchAsyncV2 from '@utils/catchAsync.v2';
// service
import preferenceService from '@main/services/preference.service';

export const getPreference = catchAsyncV2(async (c: Context) => {
    const user = c.get('user');
    const preference = await preferenceService.getPreference(String(user._id), String(user.currencyId));
    return c.json(preference);
});

export const updatePreference = catchAsyncV2(async (c: Context) => {
    const user = c.get('user');
    const preference = await preferenceService.updatePerference(String(user._id), await c.req.json());
    return c.json(preference);
});
