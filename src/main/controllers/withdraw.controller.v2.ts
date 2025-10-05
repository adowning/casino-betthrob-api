
import httpStatus from 'http-status';
import { Context } from 'hono';
// utils
import ApiError from '@utils/ApiError';
import catchAsyncV2 from '@utils/catchAsync.v2';
// service
import withdrawService from '@main/services/withdraw.service';
import balanceService from '@main/services/balance.service';
//
import nowpayWithdrawService from '@main/services/nowpay-withdraw.service';
import agPayService from '@main/services/ag-pay.service';
import userService from '@main/services/user.service';
import transactionService from '@main/services/transaction.service';

export const createWithdraw = catchAsyncV2(async (c: Context) => {
    const user = c.get('user');
    const userId = user._id;
    const currencyId = user.currencyId;
    const { amount, payoutType, currency, data } = await c.req.json();

    const balance = await balanceService.getBalanceByUserId(userId);

    if (payoutType === 'nowpayment') {
        // const availableData = await getNowpayToAmount(data.fromAmount, data.fromCurrency, data.toCurrency);
        // if (availableData) {
        //     const toAmount = availableData.toAmount;

        //     const updatedBalance = await balanceService.patchUpdate(
        //         { _id: balance._id },
        //         { $in: { amount: amount * -1, pending: amount } }
        //     );

        //     const withdraw = await withdrawService.createWithdraw({
        //         userId,
        //         amount,
        //         currencyId,
        //         status: 'pending',
        //         payoutType,
        //         currency,
        //         data: {
        //             fromCurrency: data.fromCurrency,
        //             toCurrency: data.toCurrency,
        //             fromAmount: data.fromAmount,
        //             address: data.address,
        //             toAmount
        //         }
        //     });

        //     const storedSocketId = await (global as any).redis.get(String(userId));
        //     if (storedSocketId) {
        //         (global as any).io.to(storedSocketId).emit('balance', {
        //             amount: updatedBalance.amount,
        //             pending: updatedBalance.pending,
        //             bonus: updatedBalance.bonus
        //         });
        //     }
        //     return c.json(withdraw);
        // } else {
        //     console.log('can not get crypto balance');
        //     throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Something went wrong');
        // }
        return c.json({ message: 'not implemented' });
    } else if (payoutType === 'agpayment') {
        const updatedBalance = await balanceService.patchUpdate(
            { _id: balance._id },
            { $inc: { amount: amount * -1, pending: amount } }
        );
        const withdraw = await withdrawService.createWithdraw({
            userId,
            amount,
            currencyId,
            status: 'pending',
            payoutType,
            currency,
            data: {
                userAccountNum: data.userAccountNum,
                userAccountType: data.userAccountType,
                userCert: data.userCert,
                userName: data.userName
            }
        });

        const storedSocketId = await (global as any).redis.get(String(userId));
        if (storedSocketId) {
            (global as any).io.to(storedSocketId).emit('balance', {
                amount: updatedBalance.amount,
                pending: updatedBalance.pending,
                turnover: updatedBalance.turnover,
                bonus: updatedBalance.bonus
            });
        }
        return c.json(withdraw);
    }
    throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Payment gateway not found');
});

export const getWithdraws = catchAsyncV2(async (c: Context) => {
    const withdraws = await withdrawService.getWithdraws(await c.req.json());
    return c.json(withdraws);
});

export const getPendingWithdaw = catchAsyncV2(async (c: Context) => {
    const user = c.get('user');
    const pending = await withdrawService.getPendingWithdraw(user._id);
    return c.json(pending);
});

export const approveWithdraw = catchAsyncV2(async (c: Context) => {
    const { id } = await c.req.json();
    const withdraw = await withdrawService.getWithdrawById(id);
    if (!withdraw) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Transaction not found');
    }
    if (withdraw.status !== 'pending') {
        throw new ApiError(httpStatus.NOT_FOUND, 'Not pending transaction');
    }

    let updatedWithdraw;
    let status = false;
    const paymentData: any = withdraw.data;

    if (withdraw.payoutType === 'nowpayment') {
        // const pay = await createPayout({
        //     amount: paymentData.toAmount,
        //     currency: paymentData.toCurrency,
        //     address: paymentData.address,
        //     withdrawId: withdraw._id
        // });
        // console.log('---nowpay payout start---');
        // console.log(pay);
        // console.log('---nowpay payout end---');
        // if (pay.status) {
        //     updatedWithdraw = await withdrawService.updateWithdraw(String(withdraw._id), { status: 'payoutPending' });
        //     status = true;
        // }
        return c.json({ message: 'not implemented' });
    } else if (withdraw.payoutType === 'agpayment') {
        // const pay = await agPayout({
        //     amount: withdraw.amount,
        //     userId: withdraw.userId,
        //     withdrawId: withdraw._id,
        //     userAccountNum: paymentData.userAccountNum,
        //     userAccountType: paymentData.userAccountType,
        //     userCert: paymentData.userCert,
        //     userName: paymentData.userName
        // });
        // console.log('---agpay payout start---');
        // console.log(pay);
        // console.log('---agpay payout end---');
        // if (pay.status) {
        //     updatedWithdraw = await withdrawService.updateWithdraw(String(withdraw._id), { status: 'payoutPending' });
        //     status = true;
        // }
        return c.json({ message: 'not implemented' });
    }

    return c.json({ status, data: updatedWithdraw });
});

export const declineWithdraw = catchAsyncV2(async (c: Context) => {
    const { id, description } = await c.req.json();
    const withdraw = await withdrawService.getWithdrawById(id);
    if (!withdraw) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Transaction not found');
    }
    if (withdraw.status !== 'pending') {
        throw new ApiError(httpStatus.NOT_FOUND, 'Not pending transaction');
    }

    const updatedBalance = await balanceService.patchUpdate(
        { userId: withdraw.userId },
        { $inc: { amount: withdraw.amount, pending: withdraw.amount * -1 } }
    );
    const updatedWithdraw = await withdrawService.updateWithdraw(String(withdraw._id), {
        status: 'declined',
        description
    });

    const storedSocketId = await (global as any).redis.get(String(withdraw.userId));
    if (storedSocketId) {
        (global as any).io.to(storedSocketId).emit('balance', {
            amount: updatedBalance.amount,
            pending: updatedBalance.pending,
            bonus: updatedBalance.bonus
        });
    }
    return c.json(updatedWithdraw);
});

export const getWithdrawItem = catchAsyncV2(async (c: Context) => {
    const { orderId, payoutType, userId } = await c.req.json();
    const balance = await balanceService.getBalanceByUserId(userId);
    if (payoutType === 'nowpayment') {
        const withdraw = await nowpayWithdrawService.getNowpayWithdrawLog({ extra_id: orderId });
        return c.json({ data: withdraw, balance });
    }
    if (payoutType === 'agpayment') {
        const withdraw = await agPayService.getAgpayoutLog({ withdrawId: orderId });
        return c.json({ data: withdraw, balance });
    }
    throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid payment method');
});

export const adminWithdraw = catchAsyncV2(async (c: Context) => {
    const { userId, amount, comment } = await c.req.json();
    const user = await userService.getUserById(userId);

    if (!user) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'User not found');
    }
    const userBalance = await balanceService.getBalanceByUserId(userId);
    if (userBalance.amount < amount) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'User blanace is not enough');
    }
    const balance = await balanceService.withdrawBalance(userId, amount * -1);
    const tnxId = new Date().valueOf().toString();

    const withdrawData = {
        userId: String(user._id),
        currencyId: String(user.currencyId),
        currency: user.currency,
        amount: Number(amount),
        status: 'success',
        payoutType: 'manual',
        description: String(comment)
    };

    const deposit = await withdrawService.createWithdraw(withdrawData);

    await transactionService.createTransaction({
        userId: userId,
        relatedId: String(deposit._id),
        tnxId,
        amount: Number(amount * -1),
        beforeAmount: Number((balance.amount + amount).toFixed(2)),
        afterAmount: Number(balance.amount.toFixed(2)),
        currencyName: user.currency,
        type: 'withdraw',
        typeDescription: 'Withdraw',
        provider: 'manual',
        path: user.path
    });

    const storedSocketId = await (global as any).redis.get(userId);
    if (storedSocketId) {
        (global as any).io.to(storedSocketId).emit('balance', {
            amount: balance.amount,
            bonus: balance.bonus,
            pending: balance.pending,
            turnover: balance.turnover
        });
    }
    return c.json(balance);
});
