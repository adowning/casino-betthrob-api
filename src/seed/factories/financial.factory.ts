import { definedepositsFactory } from '../../__generated__/fabbrica';
import { definewithdrawsFactory } from '../../__generated__/fabbrica';
import { definetransactionsFactory } from '../../__generated__/fabbrica';
import { defineag_payin_logsFactory } from '../../__generated__/fabbrica';
import { defineag_payout_logsFactory } from '../../__generated__/fabbrica';
import { Prisma } from '../../prisma';
import { SEEDING_CONFIG, CURRENCY_MAPPING } from '../config/constants';
import { RandomData } from '../utils/random-data';

/**
 * Financial factory definitions for deposits, withdrawals, and transactions
 * Creates realistic financial data with proper AG integration
 */

export const depositsFactory = definedepositsFactory({
  defaultData: async (ctx) => {
    const amount = RandomData.generateDepositAmount();
    const currency = RandomData.generateCurrency();

    return {
      currency: currency,
      amount: amount,
      actually_amount: amount, // Same as amount for successful deposits
      status: 'success',
      payin_type: 'ag_pay', // Using AG payment system
      description: RandomData.generateTransactionDescription('deposit'),
      gateway_order_id: `gw_${Date.now()}_${ctx.seq}`,
      data: {},
      created_at: new Date(),
      updated_at: new Date()
      // user_id, currency_id, balance_id will be set by orchestrator
    };
  }
});

export const withdrawsFactory = definewithdrawsFactory({
  defaultData: async (ctx) => {
    const amount = RandomData.generateWithdrawalAmount(1000); // Assume max balance of 1000

    return {
      currency: 'USD',
      amount: amount,
      status: 'success',
      payout_type: 'ag_payout', // Using AG payout system
      description: RandomData.generateTransactionDescription('withdrawal'),
      gateway_order_id: `gw_wd_${Date.now()}_${ctx.seq}`,
      data: {},
      created_at: new Date(),
      updated_at: new Date()
      // user_id, currency_id will be set by orchestrator
    };
  }
});

export const transactionsFactory = definetransactionsFactory({
  defaultData: async (ctx) => {
    const amount = RandomData.generateDepositAmount();
    const transactionTypes = ['deposit', 'withdraw', 'bet', 'win', 'bonus'];
    const type = transactionTypes[Math.floor(Math.random() * transactionTypes.length)];

    return {
      related_id: `rel_${ctx.seq}`,
      tnx_id: `tnx_${Date.now()}_${ctx.seq}`,
      amount: type === 'bet' ? -amount : amount, // Negative for bets
      before_amount: Math.max(0, amount - 50), // Random before amount
      after_amount: amount,
      currency_name: RandomData.generateCurrency(),
      type: type,
      type_description: RandomData.generateTransactionDescription(type as any),
      game_name: type === 'bet' || type === 'win' ? 'Sample Game' : null,
      game_id: type === 'bet' || type === 'win' ? `GAME_${ctx.seq}` : null,
      path: [],
      category: type === 'bet' || type === 'win' ? 'casino' : 'payment',
      provider: type === 'bet' || type === 'win' ? 'ag-casino' : null,
      created_at: new Date(),
      updated_at: new Date()
      // user_id will be set by orchestrator
    };
  }
});

/**
 * AG-specific payment log factories
 */
export const agPayinLogsFactory = defineag_payin_logsFactory({
  defaultData: async (ctx) => {
    const amount = RandomData.generateDepositAmount();

    return {
      msg: 'Deposit processed successfully',
      status: 1, // Success status
      order_status_desc: 'Completed',
      amount: amount,
      real_pay_amount: amount,
      merchant_order_id: `mo_${Date.now()}_${ctx.seq}`,
      ag_order_id: `ag_${Date.now()}_${ctx.seq}`,
      pay_type: 1, // Credit card
      create_time: Math.floor(Date.now() / 1000),
      created_at: new Date(),
      updated_at: new Date()
      // deposit_id and user_id will be set by orchestrator
    };
  }
});

export const agPayoutLogsFactory = defineag_payout_logsFactory({
  defaultData: async (ctx) => {
    const amount = RandomData.generateWithdrawalAmount(1000);

    return {
      msg: 'Withdrawal processed successfully',
      status: 1, // Success status
      status_desc: 'Completed',
      amount: amount,
      merchant_order_id: `mo_wd_${Date.now()}_${ctx.seq}`,
      ag_order_id: `ag_wd_${Date.now()}_${ctx.seq}`,
      pay_type: 1, // Bank transfer
      create_time: Math.floor(Date.now() / 1000),
      user_cert: 'verified',
      user_name: 'Verified User',
      validate_user_cert: true,
      created_at: new Date(),
      updated_at: new Date()
      // user_id and withdraw_id will be set by orchestrator
    };
  }
});

/**
 * Trait for creating deposits with specific payment methods
 */
export const createDepositWithPaymentMethod = {
  creditCard: definedepositsFactory({
    defaultData: async () => {
      const amount = RandomData.generateDepositAmount();

      return {
        currency: 'USD',
        amount: amount,
        actually_amount: amount,
        status: 'success',
        payin_type: 'credit_card',
        description: 'Credit card deposit - Visa ending in 1234',
        gateway_order_id: `cc_${Date.now()}`,
        data: { payment_method: 'credit_card', last4: '1234' },
        created_at: new Date(),
        updated_at: new Date()
      };
    }
  }),

  crypto: definedepositsFactory({
    defaultData: async () => {
      const amount = RandomData.generateDepositAmount();

      return {
        currency: 'USD',
        amount: amount,
        actually_amount: amount * 0.95, // Slight discount for crypto
        status: 'success',
        payin_type: 'cryptocurrency',
        description: 'Bitcoin deposit - 1.5 BTC',
        gateway_order_id: `crypto_${Date.now()}`,
        data: { crypto_currency: 'BTC', exchange_rate: 45000 },
        created_at: new Date(),
        updated_at: new Date()
      };
    }
  }),

  bankTransfer: definedepositsFactory({
    defaultData: async () => {
      const amount = RandomData.generateDepositAmount() * 2; // Larger amounts for bank transfers

      return {
        currency: 'USD',
        amount: amount,
        actually_amount: amount,
        status: 'success',
        payin_type: 'bank_transfer',
        description: 'Bank wire transfer',
        gateway_order_id: `bank_${Date.now()}`,
        data: { bank_name: 'Example Bank', routing_number: '123456789' },
        created_at: new Date(),
        updated_at: new Date()
      };
    }
  })
};

/**
 * Trait for creating withdrawals with different methods
 */
export const createWithdrawalWithMethod = {
  bankWithdrawal: definewithdrawsFactory({
    defaultData: async () => {
      const amount = RandomData.generateWithdrawalAmount(1000);

      return {
        currency: 'USD',
        amount: amount,
        status: 'success',
        payout_type: 'bank_transfer',
        description: 'Bank account withdrawal',
        gateway_order_id: `bank_wd_${Date.now()}`,
        data: { bank_name: 'Example Bank', account_ending: '1234' },
        created_at: new Date(),
        updated_at: new Date()
      };
    }
  }),

  cryptoWithdrawal: definewithdrawsFactory({
    defaultData: async () => {
      const amount = RandomData.generateWithdrawalAmount(500);

      return {
        currency: 'USD',
        amount: amount,
        status: 'success',
        payout_type: 'cryptocurrency',
        description: 'Bitcoin wallet withdrawal',
        gateway_order_id: `crypto_wd_${Date.now()}`,
        data: { crypto_currency: 'BTC', wallet_address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa' },
        created_at: new Date(),
        updated_at: new Date()
      };
    }
  })
};

/**
 * Helper function to create complete deposit flow (deposit + ag_payin_logs)
 */
export async function createCompleteDepositFlow(
  userId: string,
  currencyId: string,
  balanceId: string
) {
  // Create the deposit record
  const deposit = await depositsFactory.create({
    user_id: userId,
    currency_id: currencyId,
    balance_id: balanceId,
    currency: 'USD',
    amount: RandomData.generateDepositAmount(),
    actually_amount: 0, // Will be updated by AG callback
    status: 'pending',
    payin_type: 'ag_pay',
    description: 'AG Pay deposit',
    gateway_order_id: `dep_${Date.now()}`,
    data: {}
  });

  // Create corresponding AG payin log
  const agPayinLog = await agPayinLogsFactory.create({
    user_id: userId,
    deposit_id: deposit.id,
    amount: deposit.amount,
    status: 1,
    merchant_order_id: deposit.gateway_order_id || '',
    ag_order_id: `ag_${Date.now()}`,
    pay_type: 1
  });

  return { deposit, agPayinLog };
}

/**
 * Helper function to create complete withdrawal flow (withdrawal + ag_payout_logs)
 */
export async function createCompleteWithdrawalFlow(
  userId: string,
  currencyId: string,
  amount: number
) {
  // Create the withdrawal record
  const withdrawal = await withdrawsFactory.create({
    user_id: userId,
    currency_id: currencyId,
    currency: 'USD',
    amount: amount,
    status: 'pending',
    payout_type: 'ag_payout',
    description: 'AG Pay withdrawal',
    gateway_order_id: `wd_${Date.now()}`,
    data: {}
  });

  // Create corresponding AG payout log
  const agPayoutLog = await agPayoutLogsFactory.create({
    user_id: userId,
    withdraw_id: withdrawal.id,
    amount: amount,
    status: 1,
    merchant_order_id: withdrawal.gateway_order_id || '',
    ag_order_id: `ag_wd_${Date.now()}`,
    pay_type: 1
  });

  return { withdrawal, agPayoutLog };
}

/**
 * Trait for creating transactions with specific types
 */
export const createTransactionWithType = {
  bet: definetransactionsFactory({
    defaultData: async (ctx) => {
      const betAmount = RandomData.generateBetAmount('normal');

      return {
        related_id: `bet_${ctx.seq}`,
        tnx_id: `tnx_bet_${Date.now()}_${ctx.seq}`,
        amount: -betAmount, // Negative for bets
        before_amount: betAmount + 100, // Balance before bet
        after_amount: 100, // Balance after bet
        currency_name: 'USD',
        type: 'bet',
        type_description: 'Casino bet placed',
        game_name: 'Sample Slot Game',
        game_id: `GAME_${ctx.seq}`,
        category: 'casino',
        provider: 'ag-casino',
        created_at: new Date(),
        updated_at: new Date()
      };
    }
  }),

  win: definetransactionsFactory({
    defaultData: async (ctx) => {
      const winAmount = RandomData.generateBetAmount('normal') * 2.5; // 2.5x multiplier

      return {
        related_id: `win_${ctx.seq}`,
        tnx_id: `tnx_win_${Date.now()}_${ctx.seq}`,
        amount: winAmount,
        before_amount: 100,
        after_amount: 100 + winAmount,
        currency_name: 'USD',
        type: 'win',
        type_description: 'Casino winnings',
        game_name: 'Sample Slot Game',
        game_id: `GAME_${ctx.seq}`,
        category: 'casino',
        provider: 'ag-casino',
        created_at: new Date(),
        updated_at: new Date()
      };
    }
  }),

  bonus: definetransactionsFactory({
    defaultData: async (ctx) => {
      const bonusAmount = RandomData.generateDepositAmount() * 0.5; // 50% bonus

      return {
        related_id: `bonus_${ctx.seq}`,
        tnx_id: `tnx_bonus_${Date.now()}_${ctx.seq}`,
        amount: bonusAmount,
        before_amount: 100,
        after_amount: 100 + bonusAmount,
        currency_name: 'USD',
        type: 'bonus',
        type_description: 'Welcome bonus credited',
        category: 'payment',
        provider: null,
        created_at: new Date(),
        updated_at: new Date()
      };
    }
  })
};