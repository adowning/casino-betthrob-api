
import httpStatus from 'http-status';
import { Context } from 'hono';
// utils
import ApiError from '@utils/ApiError';
import catchAsyncV2 from '@utils/catchAsync.v2';
// service
import currencyService from '@main/services/currency.service';

export const getCurrencies = catchAsyncV2(async (c: Context) => {
    const currencies = await currencyService.getCurrencies();
    return c.json(currencies);
});

export const getEnableCurrencies = catchAsyncV2(async (c: Context) => {
    const currencies = await currencyService.getEnableCurrencies();
    return c.json(currencies);
});

export const createCurrency = catchAsyncV2(async (c: Context) => {
    const currencyData = await c.req.json();
    if (await currencyService.nameTaken(currencyData.name)) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Currency Name already taken.');
    }

    const currency = await currencyService.createCurrency(currencyData);
    return c.json(currency, httpStatus.CREATED);
});

export const getCurrency = catchAsyncV2(async (c: Context) => {
    const { currencyId } = c.req.param();

    const currency = await currencyService.getCurrencyById(currencyId);
    if (currency) {
        return c.json(currency);
    }

    throw new ApiError(httpStatus.NOT_FOUND, 'Currency not found');
});

export const updateCurrency = catchAsyncV2(async (c: Context) => {
    const { currencyId } = c.req.param();
    const updateData = await c.req.json();

    const currency = await currencyService.getCurrencyById(currencyId);
    if (!currency) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Currency not found');
    }

    if (updateData.name) {
        if (await currencyService.nameTaken(updateData.name, currencyId)) {
            throw new ApiError(httpStatus.BAD_REQUEST, 'Currency Name already taken');
        }
    }
    const updatedCurrnecy = await currencyService.patchUpdate({ _id: currencyId }, updateData);
    return c.json(updatedCurrnecy);
});

export const deleteCurrency = catchAsyncV2(async (c: Context) => {
    const { currencyId } = c.req.param();

    const currency = await currencyService.getCurrencyById(currencyId);
    if (!currency) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Currency not found');
    }

    const updatedCurrnecy = await currencyService.deleteCurrency(currencyId);
    return c.json(updatedCurrnecy, httpStatus.NO_CONTENT);
});
