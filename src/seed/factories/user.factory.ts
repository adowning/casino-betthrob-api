import { defineusersFactory } from '../../__generated__/fabbrica';
import { defineaffiliatesFactory } from '../../__generated__/fabbrica';
import { definebalancesFactory } from '../../__generated__/fabbrica';
import { definepreferencesFactory } from '../../__generated__/fabbrica';
import { Prisma } from '../../prisma';
import { SEEDING_CONFIG, USER_BEHAVIOR_PATTERNS } from '../config/constants';
import { RandomData } from '../utils/random-data';

/**
 * User and affiliate factory definitions
 * Handles user creation with proper relationships and realistic data
 */

export const usersFactory = defineusersFactory({
  defaultData: async (ctx) => {
    const userProfile = RandomData.generateUserProfile();
    const geoData = RandomData.generateGeographicData();

    // Determine user type based on sequence (for variety)
    const userTypes = ['casual', 'normal', 'high_roller', 'vip'] as const;
    const userType = userTypes[ctx.seq % userTypes.length] as keyof typeof USER_BEHAVIOR_PATTERNS;

    return {
      username: userProfile.username,
      email: userProfile.email,
      phone: userProfile.phone,
      first_name: userProfile.firstName,
      last_name: userProfile.lastName,
      country: geoData.country,
      email_verified: userProfile.emailVerified,
      phone_verified: userProfile.phoneVerified,
      kyc_verified: userProfile.kycVerified,
      deposit_count: 0,
      currency: userProfile.currency,
      invite_code: null, // Will be set if user has invitor
      path: [], // Will be set based on affiliate hierarchy
      avatar: userProfile.avatar,
      status: userProfile.status,
      role: userProfile.role,
      password: userProfile.password,
      referral_init: false,
      affiliate_init: false,
      created_at: new Date(),
      updated_at: new Date()
    };
  }
});

export const affiliatesFactory = defineaffiliatesFactory({
  defaultData: (ctx) => {
    const affiliateProfile = RandomData.generateAffiliateProfile();

    return {
      username: affiliateProfile.username,
      first_name: affiliateProfile.firstName,
      last_name: affiliateProfile.lastName,
      email: affiliateProfile.email,
      referral_code: affiliateProfile.referralCode,
      parent_id: null, // Will be set for sub-affiliates
      path: [], // Will be populated based on hierarchy
      status: affiliateProfile.status,
      role: affiliateProfile.role,
      password: affiliateProfile.password,
      created_at: new Date(),
      updated_at: new Date()
    };
  }
});

export const balancesFactory = definebalancesFactory({
  defaultData: async (ctx) => {
    const initialBalance = SEEDING_CONFIG.INITIAL_BALANCE_RANGE.min +
      Math.random() * (SEEDING_CONFIG.INITIAL_BALANCE_RANGE.max -
                      SEEDING_CONFIG.INITIAL_BALANCE_RANGE.min);

    return {
      amount: initialBalance,
      pending: 0,
      bonus: 0,
      withdrawable: initialBalance,
      turnover: 0,
      created_at: new Date(),
      updated_at: new Date()
      // currencies and users relationships will be set by seeding orchestrator
    };
  }
});

export const preferencesFactory = definepreferencesFactory({
  defaultData: () => ({
    language: 'en',
    theme: RandomData.generateWeightedBoolean(70) ? 'dark' : 'light', // 70% dark theme
    hide_username: RandomData.generateWeightedBoolean(80), // 80% hide username
    max_bet_alert: RandomData.generateWeightedBoolean(90), // 90% enable bet alerts
    deposit_email_notify: RandomData.generateWeightedBoolean(95), // 95% email notifications
    withdraw_email_notify: RandomData.generateWeightedBoolean(95),
    marketing_email_notify: RandomData.generateWeightedBoolean(60), // 60% marketing emails
    created_at: new Date(),
    updated_at: new Date()
    // users relationship will be set by seeding orchestrator
  })
});

/**
 * Trait for creating users with specific characteristics
 */
export const createUserWithTraits = {
  // High-value user for testing VIP features
  vipUser: defineusersFactory({
    defaultData: async (ctx) => {
      const userProfile = RandomData.generateUserProfile();

      return {
        username: `vip_user_${ctx.seq}`,
        email: `vip${ctx.seq}@example.com`,
        phone: `+1234567${String(ctx.seq).padStart(3, '0')}`,
        first_name: 'VIP',
        last_name: `Player${ctx.seq}`,
        country: { code: 'US', name: 'United States' },
        email_verified: true,
        phone_verified: true,
        kyc_verified: true,
        deposit_count: 15,
        currency: 'USD',
        avatar: 'avatar1.png',
        status: 'active',
        role: 'user',
        password: 'SecurePass123!',
        referral_init: true,
        affiliate_init: true,
        created_at: new Date(),
        updated_at: new Date()
      };
    }
  }),

  // New user for testing onboarding
  newUser: defineusersFactory({
    defaultData: () => {
      const userProfile = RandomData.generateUserProfile();

      return {
        username: `new_user_${Date.now()}`,
        email: `new${Date.now()}@example.com`,
        phone: `+1987654${String(Date.now()).slice(-3)}`,
        first_name: 'New',
        last_name: 'User',
        country: { code: 'US', name: 'United States' },
        email_verified: false,
        phone_verified: false,
        kyc_verified: false,
        deposit_count: 0,
        currency: 'USD',
        avatar: 'avatar1.png',
        status: 'active',
        role: 'user',
        password: 'NewUserPass123!',
        referral_init: false,
        affiliate_init: false,
        created_at: new Date(),
        updated_at: new Date()
      };
    }
  }),

  // User with specific currency
  currencyUser: (currency: string) => defineusersFactory({
    defaultData: () => {
      const userProfile = RandomData.generateUserProfile();

      return {
        username: `${currency.toLowerCase()}_user_${Date.now()}`,
        email: `${currency.toLowerCase()}${Date.now()}@example.com`,
        phone: `+1555${String(Date.now()).slice(-6)}`,
        first_name: userProfile.firstName,
        last_name: userProfile.lastName,
        country: { code: 'US', name: 'United States' },
        email_verified: true,
        phone_verified: false,
        kyc_verified: false,
        deposit_count: 3,
        currency: currency,
        avatar: 'avatar1.png',
        status: 'active',
        role: 'user',
        password: 'CurrencyUser123!',
        referral_init: false,
        affiliate_init: false,
        created_at: new Date(),
        updated_at: new Date()
      };
    }
  })
};

/**
 * Trait for creating affiliates with specific hierarchy
 */
export const createAffiliateWithTraits = {
  // Master affiliate (top level)
  masterAffiliate: defineaffiliatesFactory({
    defaultData: () => ({
      username: 'master_affiliate',
      first_name: 'Master',
      last_name: 'Affiliate',
      email: 'master@affiliate.com',
      referral_code: 'MASTER001',
      parent_id: null,
      path: [],
      status: 'active',
      role: 'affiliate',
      password: 'MasterAffiliate123!',
      created_at: new Date(),
      updated_at: new Date()
    })
  }),

  // Sub-affiliate under master
  subAffiliate: (parentId: string) => defineaffiliatesFactory({
    defaultData: () => ({
      username: `sub_affiliate_${Date.now()}`,
      first_name: 'Sub',
      last_name: 'Affiliate',
      email: `sub${Date.now()}@affiliate.com`,
      referral_code: `SUB${String(Date.now()).slice(-4)}`,
      parent_id: parentId,
      path: [], // Will be calculated based on parent
      status: 'active',
      role: 'affiliate',
      password: 'SubAffiliate123!',
      created_at: new Date(),
      updated_at: new Date()
    })
  })
};

/**
 * Helper function to create user with affiliate relationship
 */
export async function createUserWithAffiliate(
  affiliateId?: string,
  invitorId?: string
) {
  const userData = await usersFactory.build();

  if (affiliateId) {
    // This user is referred by an affiliate
    userData.invite_code = `AFF${String(Date.now()).slice(-4)}`;
    userData.invitor_id = affiliateId;
  }

  return await usersFactory.create(userData);
}

/**
 * Helper function to create complete user setup (user + balance + preferences)
 */
export async function createCompleteUserSetup(
  affiliateId?: string,
  currencyId?: string
) {
  // Create user first
  const user = await createUserWithAffiliate(affiliateId);

  // Create balance for user
  const balance = await balancesFactory.create({
    user_id: user.id,
    currency_id: currencyId || 'default-currency-id', // Will be set by orchestrator
    amount: SEEDING_CONFIG.INITIAL_BALANCE_RANGE.min +
           Math.random() * (SEEDING_CONFIG.INITIAL_BALANCE_RANGE.max -
                           SEEDING_CONFIG.INITIAL_BALANCE_RANGE.min),
    pending: 0,
    bonus: 0,
    withdrawable: 0,
    turnover: 0
  });

  // Create preferences for user
  const preferences = await preferencesFactory.create({
    user_id: user.id,
    language: 'en',
    theme: 'dark',
    hide_username: true,
    max_bet_alert: true,
    deposit_email_notify: true,
    withdraw_email_notify: true,
    marketing_email_notify: Math.random() > 0.5
  });

  return { user, balance, preferences };
}