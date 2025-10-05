
import { Context, Next } from 'hono';

const catchAsyncV2 = (fn: (c: Context, next: Next) => Promise<any>) => {
    return (c: Context, next: Next) => {
        Promise.resolve(fn(c, next)).catch((err) => next(err));
    };
};

export default catchAsyncV2;
