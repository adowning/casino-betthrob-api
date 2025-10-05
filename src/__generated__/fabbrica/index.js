"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.definewithdrawsFactory = exports.definevip_tiersFactory = exports.definevip_spin_rewardsFactory = exports.definevip_spin_prizesFactory = exports.definevip_levelsFactory = exports.definevip_level_up_bonusesFactory = exports.definevip_cashbacksFactory = exports.defineusersFactory = exports.definetransactionsFactory = exports.definesportsFactory = exports.definesettingsFactory = exports.definesessionsFactory = exports.definereferral_codesFactory = exports.defineprovidersFactory = exports.definepreferencesFactory = exports.defineplayer_bonusesFactory = exports.definepassword_logsFactory = exports.defineotpsFactory = exports.definenowpay_deposit_logsFactory = exports.definenowpay_currenciesFactory = exports.definenotificationsFactory = exports.definekycsFactory = exports.definehelpsFactory = exports.definegs_pay_withdraw_logsFactory = exports.definegs_pay_deposit_logsFactory = exports.definegamesFactory = exports.definedepositsFactory = exports.definecurrenciesFactory = exports.definecasino_logsFactory = exports.definebonusesFactory = exports.definebannersFactory = exports.definebalancesFactory = exports.defineauth_logsFactory = exports.defineag_payout_logsFactory = exports.defineag_payin_logsFactory = exports.defineag_logsFactory = exports.defineag_gamesFactory = exports.defineag_categoriesFactory = exports.defineaffiliatesFactory = exports.defineaffiliate_logsFactory = exports.initialize = exports.resetScalarFieldValueGenerator = exports.registerScalarFieldValueGenerator = exports.resetSequence = void 0;
const internal_1 = require("@quramy/prisma-fabbrica/lib/internal");
var internal_2 = require("@quramy/prisma-fabbrica/lib/internal");
Object.defineProperty(exports, "resetSequence", { enumerable: true, get: function () { return internal_2.resetSequence; } });
Object.defineProperty(exports, "registerScalarFieldValueGenerator", { enumerable: true, get: function () { return internal_2.registerScalarFieldValueGenerator; } });
Object.defineProperty(exports, "resetScalarFieldValueGenerator", { enumerable: true, get: function () { return internal_2.resetScalarFieldValueGenerator; } });
const initializer = (0, internal_1.createInitializer)();
const { getClient } = initializer;
exports.initialize = initializer.initialize;
const modelFieldDefinitions = [{
        name: "affiliate_logs",
        fields: [{
                name: "affiliates_affiliate_logs_child_idToaffiliates",
                type: "affiliates",
                relationName: "affiliate_logs_child_idToaffiliates"
            }, {
                name: "affiliates_affiliate_logs_invitor_idToaffiliates",
                type: "affiliates",
                relationName: "affiliate_logs_invitor_idToaffiliates"
            }]
    }, {
        name: "affiliates",
        fields: [{
                name: "affiliate_logs_affiliate_logs_child_idToaffiliates",
                type: "affiliate_logs",
                relationName: "affiliate_logs_child_idToaffiliates"
            }, {
                name: "affiliate_logs_affiliate_logs_invitor_idToaffiliates",
                type: "affiliate_logs",
                relationName: "affiliate_logs_invitor_idToaffiliates"
            }, {
                name: "affiliates",
                type: "affiliates",
                relationName: "affiliatesToaffiliates"
            }, {
                name: "other_affiliates",
                type: "affiliates",
                relationName: "affiliatesToaffiliates"
            }]
    }, {
        name: "ag_categories",
        fields: []
    }, {
        name: "ag_games",
        fields: []
    }, {
        name: "ag_logs",
        fields: [{
                name: "users",
                type: "users",
                relationName: "ag_logsTousers"
            }]
    }, {
        name: "ag_payin_logs",
        fields: [{
                name: "deposits",
                type: "deposits",
                relationName: "ag_payin_logsTodeposits"
            }, {
                name: "users",
                type: "users",
                relationName: "ag_payin_logsTousers"
            }]
    }, {
        name: "ag_payout_logs",
        fields: [{
                name: "users",
                type: "users",
                relationName: "ag_payout_logsTousers"
            }, {
                name: "withdraws",
                type: "withdraws",
                relationName: "ag_payout_logsTowithdraws"
            }]
    }, {
        name: "auth_logs",
        fields: [{
                name: "users",
                type: "users",
                relationName: "auth_logsTousers"
            }]
    }, {
        name: "balances",
        fields: [{
                name: "currencies",
                type: "currencies",
                relationName: "balancesTocurrencies"
            }, {
                name: "users",
                type: "users",
                relationName: "balancesTousers"
            }, {
                name: "deposits",
                type: "deposits",
                relationName: "balancesTodeposits"
            }]
    }, {
        name: "banners",
        fields: []
    }, {
        name: "bonuses",
        fields: [{
                name: "player_bonuses",
                type: "player_bonuses",
                relationName: "bonusesToplayer_bonuses"
            }]
    }, {
        name: "casino_logs",
        fields: [{
                name: "users",
                type: "users",
                relationName: "casino_logsTousers"
            }]
    }, {
        name: "currencies",
        fields: [{
                name: "balances",
                type: "balances",
                relationName: "balancesTocurrencies"
            }, {
                name: "deposits",
                type: "deposits",
                relationName: "currenciesTodeposits"
            }, {
                name: "users",
                type: "users",
                relationName: "currenciesTousers"
            }, {
                name: "withdraws",
                type: "withdraws",
                relationName: "currenciesTowithdraws"
            }]
    }, {
        name: "deposits",
        fields: [{
                name: "ag_payin_logs",
                type: "ag_payin_logs",
                relationName: "ag_payin_logsTodeposits"
            }, {
                name: "balances",
                type: "balances",
                relationName: "balancesTodeposits"
            }, {
                name: "currencies",
                type: "currencies",
                relationName: "currenciesTodeposits"
            }, {
                name: "users",
                type: "users",
                relationName: "depositsTousers"
            }, {
                name: "gs_pay_deposit_logs",
                type: "gs_pay_deposit_logs",
                relationName: "depositsTogs_pay_deposit_logs"
            }, {
                name: "nowpay_deposit_logs",
                type: "nowpay_deposit_logs",
                relationName: "depositsTonowpay_deposit_logs"
            }]
    }, {
        name: "games",
        fields: []
    }, {
        name: "gs_pay_deposit_logs",
        fields: [{
                name: "deposits",
                type: "deposits",
                relationName: "depositsTogs_pay_deposit_logs"
            }, {
                name: "users",
                type: "users",
                relationName: "gs_pay_deposit_logsTousers"
            }]
    }, {
        name: "gs_pay_withdraw_logs",
        fields: [{
                name: "users",
                type: "users",
                relationName: "gs_pay_withdraw_logsTousers"
            }]
    }, {
        name: "helps",
        fields: []
    }, {
        name: "kycs",
        fields: [{
                name: "users",
                type: "users",
                relationName: "kycsTousers"
            }]
    }, {
        name: "notifications",
        fields: []
    }, {
        name: "nowpay_currencies",
        fields: []
    }, {
        name: "nowpay_deposit_logs",
        fields: [{
                name: "deposits",
                type: "deposits",
                relationName: "depositsTonowpay_deposit_logs"
            }, {
                name: "users",
                type: "users",
                relationName: "nowpay_deposit_logsTousers"
            }]
    }, {
        name: "otps",
        fields: [{
                name: "users",
                type: "users",
                relationName: "otpsTousers"
            }]
    }, {
        name: "password_logs",
        fields: [{
                name: "users_password_logs_actor_idTousers",
                type: "users",
                relationName: "password_logs_actor_idTousers"
            }, {
                name: "users_password_logs_user_idTousers",
                type: "users",
                relationName: "password_logs_user_idTousers"
            }]
    }, {
        name: "player_bonuses",
        fields: [{
                name: "bonuses",
                type: "bonuses",
                relationName: "bonusesToplayer_bonuses"
            }, {
                name: "users",
                type: "users",
                relationName: "player_bonusesTousers"
            }]
    }, {
        name: "preferences",
        fields: [{
                name: "users",
                type: "users",
                relationName: "preferencesTousers"
            }]
    }, {
        name: "providers",
        fields: []
    }, {
        name: "referral_codes",
        fields: [{
                name: "users",
                type: "users",
                relationName: "referral_codesTousers"
            }]
    }, {
        name: "sessions",
        fields: [{
                name: "users",
                type: "users",
                relationName: "sessionsTousers"
            }]
    }, {
        name: "settings",
        fields: []
    }, {
        name: "sports",
        fields: []
    }, {
        name: "transactions",
        fields: [{
                name: "users",
                type: "users",
                relationName: "transactionsTousers"
            }]
    }, {
        name: "users",
        fields: [{
                name: "ag_logs",
                type: "ag_logs",
                relationName: "ag_logsTousers"
            }, {
                name: "ag_payin_logs",
                type: "ag_payin_logs",
                relationName: "ag_payin_logsTousers"
            }, {
                name: "ag_payout_logs",
                type: "ag_payout_logs",
                relationName: "ag_payout_logsTousers"
            }, {
                name: "auth_logs",
                type: "auth_logs",
                relationName: "auth_logsTousers"
            }, {
                name: "balances",
                type: "balances",
                relationName: "balancesTousers"
            }, {
                name: "casino_logs",
                type: "casino_logs",
                relationName: "casino_logsTousers"
            }, {
                name: "deposits",
                type: "deposits",
                relationName: "depositsTousers"
            }, {
                name: "gs_pay_deposit_logs",
                type: "gs_pay_deposit_logs",
                relationName: "gs_pay_deposit_logsTousers"
            }, {
                name: "gs_pay_withdraw_logs",
                type: "gs_pay_withdraw_logs",
                relationName: "gs_pay_withdraw_logsTousers"
            }, {
                name: "kycs",
                type: "kycs",
                relationName: "kycsTousers"
            }, {
                name: "nowpay_deposit_logs",
                type: "nowpay_deposit_logs",
                relationName: "nowpay_deposit_logsTousers"
            }, {
                name: "otps",
                type: "otps",
                relationName: "otpsTousers"
            }, {
                name: "password_logs_password_logs_actor_idTousers",
                type: "password_logs",
                relationName: "password_logs_actor_idTousers"
            }, {
                name: "password_logs_password_logs_user_idTousers",
                type: "password_logs",
                relationName: "password_logs_user_idTousers"
            }, {
                name: "player_bonuses",
                type: "player_bonuses",
                relationName: "player_bonusesTousers"
            }, {
                name: "preferences",
                type: "preferences",
                relationName: "preferencesTousers"
            }, {
                name: "referral_codes",
                type: "referral_codes",
                relationName: "referral_codesTousers"
            }, {
                name: "sessions",
                type: "sessions",
                relationName: "sessionsTousers"
            }, {
                name: "transactions",
                type: "transactions",
                relationName: "transactionsTousers"
            }, {
                name: "currencies",
                type: "currencies",
                relationName: "currenciesTousers"
            }, {
                name: "users",
                type: "users",
                relationName: "usersTousers"
            }, {
                name: "other_users",
                type: "users",
                relationName: "usersTousers"
            }, {
                name: "vip_cashbacks",
                type: "vip_cashbacks",
                relationName: "usersTovip_cashbacks"
            }, {
                name: "vip_level_up_bonuses",
                type: "vip_level_up_bonuses",
                relationName: "usersTovip_level_up_bonuses"
            }, {
                name: "vip_spin_rewards",
                type: "vip_spin_rewards",
                relationName: "usersTovip_spin_rewards"
            }, {
                name: "withdraws",
                type: "withdraws",
                relationName: "usersTowithdraws"
            }]
    }, {
        name: "vip_cashbacks",
        fields: [{
                name: "users",
                type: "users",
                relationName: "usersTovip_cashbacks"
            }]
    }, {
        name: "vip_level_up_bonuses",
        fields: [{
                name: "users",
                type: "users",
                relationName: "usersTovip_level_up_bonuses"
            }]
    }, {
        name: "vip_levels",
        fields: [{
                name: "vip_tiers",
                type: "vip_tiers",
                relationName: "vip_levelsTovip_tiers"
            }]
    }, {
        name: "vip_spin_prizes",
        fields: [{
                name: "vip_tiers",
                type: "vip_tiers",
                relationName: "vip_spin_prizesTovip_tiers"
            }]
    }, {
        name: "vip_spin_rewards",
        fields: [{
                name: "users",
                type: "users",
                relationName: "usersTovip_spin_rewards"
            }]
    }, {
        name: "vip_tiers",
        fields: [{
                name: "vip_levels",
                type: "vip_levels",
                relationName: "vip_levelsTovip_tiers"
            }, {
                name: "vip_spin_prizes",
                type: "vip_spin_prizes",
                relationName: "vip_spin_prizesTovip_tiers"
            }]
    }, {
        name: "withdraws",
        fields: [{
                name: "ag_payout_logs",
                type: "ag_payout_logs",
                relationName: "ag_payout_logsTowithdraws"
            }, {
                name: "currencies",
                type: "currencies",
                relationName: "currenciesTowithdraws"
            }, {
                name: "users",
                type: "users",
                relationName: "usersTowithdraws"
            }]
    }];
function isaffiliate_logsaffiliates_affiliate_logs_child_idToaffiliatesFactory(x) {
    return x?._factoryFor === "affiliates";
}
function isaffiliate_logsaffiliates_affiliate_logs_invitor_idToaffiliatesFactory(x) {
    return x?._factoryFor === "affiliates";
}
function autoGenerateaffiliate_logsScalarsOrEnums({ seq }) {
    return {
        referral_code: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "affiliate_logs", fieldName: "referral_code", isId: false, isUnique: false, seq }),
        currency: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "affiliate_logs", fieldName: "currency", isId: false, isUnique: false, seq })
    };
}
function defineaffiliate_logsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("affiliate_logs", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGenerateaffiliate_logsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                affiliates_affiliate_logs_child_idToaffiliates: isaffiliate_logsaffiliates_affiliate_logs_child_idToaffiliatesFactory(defaultData.affiliates_affiliate_logs_child_idToaffiliates) ? {
                    create: await defaultData.affiliates_affiliate_logs_child_idToaffiliates.build()
                } : defaultData.affiliates_affiliate_logs_child_idToaffiliates,
                affiliates_affiliate_logs_invitor_idToaffiliates: isaffiliate_logsaffiliates_affiliate_logs_invitor_idToaffiliatesFactory(defaultData.affiliates_affiliate_logs_invitor_idToaffiliates) ? {
                    create: await defaultData.affiliates_affiliate_logs_invitor_idToaffiliates.build()
                } : defaultData.affiliates_affiliate_logs_invitor_idToaffiliates
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().affiliate_logs.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "affiliate_logs",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link affiliate_logs} model.
 *
 * @param options
 * @returns factory {@link affiliate_logsFactoryInterface}
 */
exports.defineaffiliate_logsFactory = ((options) => {
    return defineaffiliate_logsFactoryInternal(options, {});
});
exports.defineaffiliate_logsFactory.withTransientFields = defaultTransientFieldValues => options => defineaffiliate_logsFactoryInternal(options, defaultTransientFieldValues);
function isaffiliatesaffiliatesFactory(x) {
    return x?._factoryFor === "affiliates";
}
function autoGenerateaffiliatesScalarsOrEnums({ seq }) {
    return {
        username: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "affiliates", fieldName: "username", isId: false, isUnique: true, seq }),
        first_name: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "affiliates", fieldName: "first_name", isId: false, isUnique: false, seq }),
        last_name: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "affiliates", fieldName: "last_name", isId: false, isUnique: false, seq }),
        email: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "affiliates", fieldName: "email", isId: false, isUnique: true, seq }),
        referral_code: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "affiliates", fieldName: "referral_code", isId: false, isUnique: true, seq }),
        password: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "affiliates", fieldName: "password", isId: false, isUnique: false, seq })
    };
}
function defineaffiliatesFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("affiliates", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGenerateaffiliatesScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver ?? {});
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                affiliates: isaffiliatesaffiliatesFactory(defaultData.affiliates) ? {
                    create: await defaultData.affiliates.build()
                } : defaultData.affiliates
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().affiliates.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "affiliates",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link affiliates} model.
 *
 * @param options
 * @returns factory {@link affiliatesFactoryInterface}
 */
exports.defineaffiliatesFactory = ((options) => {
    return defineaffiliatesFactoryInternal(options ?? {}, {});
});
exports.defineaffiliatesFactory.withTransientFields = defaultTransientFieldValues => options => defineaffiliatesFactoryInternal(options ?? {}, defaultTransientFieldValues);
function autoGenerateag_categoriesScalarsOrEnums({ seq }) {
    return {
        category_name: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "ag_categories", fieldName: "category_name", isId: false, isUnique: false, seq }),
        category_code: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "ag_categories", fieldName: "category_code", isId: false, isUnique: false, seq })
    };
}
function defineag_categoriesFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("ag_categories", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGenerateag_categoriesScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver ?? {});
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {};
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().ag_categories.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "ag_categories",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link ag_categories} model.
 *
 * @param options
 * @returns factory {@link ag_categoriesFactoryInterface}
 */
exports.defineag_categoriesFactory = ((options) => {
    return defineag_categoriesFactoryInternal(options ?? {}, {});
});
exports.defineag_categoriesFactory.withTransientFields = defaultTransientFieldValues => options => defineag_categoriesFactoryInternal(options ?? {}, defaultTransientFieldValues);
function autoGenerateag_gamesScalarsOrEnums({ seq }) {
    return {
        game_name: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "ag_games", fieldName: "game_name", isId: false, isUnique: false, seq }),
        game_code: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "ag_games", fieldName: "game_code", isId: false, isUnique: false, seq }),
        category_code: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "ag_games", fieldName: "category_code", isId: false, isUnique: false, seq }),
        status: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "ag_games", fieldName: "status", isId: false, isUnique: false, seq })
    };
}
function defineag_gamesFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("ag_games", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGenerateag_gamesScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver ?? {});
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {};
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().ag_games.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "ag_games",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link ag_games} model.
 *
 * @param options
 * @returns factory {@link ag_gamesFactoryInterface}
 */
exports.defineag_gamesFactory = ((options) => {
    return defineag_gamesFactoryInternal(options ?? {}, {});
});
exports.defineag_gamesFactory.withTransientFields = defaultTransientFieldValues => options => defineag_gamesFactoryInternal(options ?? {}, defaultTransientFieldValues);
function isag_logsusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGenerateag_logsScalarsOrEnums({ seq }) {
    return {
        game_code: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "ag_logs", fieldName: "game_code", isId: false, isUnique: false, seq })
    };
}
function defineag_logsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("ag_logs", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGenerateag_logsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                users: isag_logsusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().ag_logs.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "ag_logs",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link ag_logs} model.
 *
 * @param options
 * @returns factory {@link ag_logsFactoryInterface}
 */
exports.defineag_logsFactory = ((options) => {
    return defineag_logsFactoryInternal(options, {});
});
exports.defineag_logsFactory.withTransientFields = defaultTransientFieldValues => options => defineag_logsFactoryInternal(options, defaultTransientFieldValues);
function isag_payin_logsdepositsFactory(x) {
    return x?._factoryFor === "deposits";
}
function isag_payin_logsusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGenerateag_payin_logsScalarsOrEnums({ seq }) {
    return {
        status: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "ag_payin_logs", fieldName: "status", isId: false, isUnique: false, seq }),
        merchant_order_id: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "ag_payin_logs", fieldName: "merchant_order_id", isId: false, isUnique: false, seq }),
        ag_order_id: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "ag_payin_logs", fieldName: "ag_order_id", isId: false, isUnique: false, seq }),
        pay_type: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "ag_payin_logs", fieldName: "pay_type", isId: false, isUnique: false, seq }),
        create_time: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "ag_payin_logs", fieldName: "create_time", isId: false, isUnique: false, seq })
    };
}
function defineag_payin_logsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("ag_payin_logs", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGenerateag_payin_logsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                deposits: isag_payin_logsdepositsFactory(defaultData.deposits) ? {
                    create: await defaultData.deposits.build()
                } : defaultData.deposits,
                users: isag_payin_logsusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().ag_payin_logs.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "ag_payin_logs",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link ag_payin_logs} model.
 *
 * @param options
 * @returns factory {@link ag_payin_logsFactoryInterface}
 */
exports.defineag_payin_logsFactory = ((options) => {
    return defineag_payin_logsFactoryInternal(options, {});
});
exports.defineag_payin_logsFactory.withTransientFields = defaultTransientFieldValues => options => defineag_payin_logsFactoryInternal(options, defaultTransientFieldValues);
function isag_payout_logsusersFactory(x) {
    return x?._factoryFor === "users";
}
function isag_payout_logswithdrawsFactory(x) {
    return x?._factoryFor === "withdraws";
}
function autoGenerateag_payout_logsScalarsOrEnums({ seq }) {
    return {
        status: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "ag_payout_logs", fieldName: "status", isId: false, isUnique: false, seq }),
        merchant_order_id: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "ag_payout_logs", fieldName: "merchant_order_id", isId: false, isUnique: false, seq }),
        ag_order_id: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "ag_payout_logs", fieldName: "ag_order_id", isId: false, isUnique: false, seq }),
        pay_type: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "ag_payout_logs", fieldName: "pay_type", isId: false, isUnique: false, seq }),
        create_time: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "ag_payout_logs", fieldName: "create_time", isId: false, isUnique: false, seq })
    };
}
function defineag_payout_logsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("ag_payout_logs", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGenerateag_payout_logsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                users: isag_payout_logsusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users,
                withdraws: isag_payout_logswithdrawsFactory(defaultData.withdraws) ? {
                    create: await defaultData.withdraws.build()
                } : defaultData.withdraws
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().ag_payout_logs.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "ag_payout_logs",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link ag_payout_logs} model.
 *
 * @param options
 * @returns factory {@link ag_payout_logsFactoryInterface}
 */
exports.defineag_payout_logsFactory = ((options) => {
    return defineag_payout_logsFactoryInternal(options, {});
});
exports.defineag_payout_logsFactory.withTransientFields = defaultTransientFieldValues => options => defineag_payout_logsFactoryInternal(options, defaultTransientFieldValues);
function isauth_logsusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGenerateauth_logsScalarsOrEnums({ seq }) {
    return {
        user_agent: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "auth_logs", fieldName: "user_agent", isId: false, isUnique: false, seq }),
        device: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "auth_logs", fieldName: "device", isId: false, isUnique: false, seq })
    };
}
function defineauth_logsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("auth_logs", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGenerateauth_logsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                users: isauth_logsusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().auth_logs.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "auth_logs",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link auth_logs} model.
 *
 * @param options
 * @returns factory {@link auth_logsFactoryInterface}
 */
exports.defineauth_logsFactory = ((options) => {
    return defineauth_logsFactoryInternal(options, {});
});
exports.defineauth_logsFactory.withTransientFields = defaultTransientFieldValues => options => defineauth_logsFactoryInternal(options, defaultTransientFieldValues);
function isbalancescurrenciesFactory(x) {
    return x?._factoryFor === "currencies";
}
function isbalancesusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGeneratebalancesScalarsOrEnums({ seq }) {
    return {};
}
function definebalancesFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("balances", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratebalancesScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                currencies: isbalancescurrenciesFactory(defaultData.currencies) ? {
                    create: await defaultData.currencies.build()
                } : defaultData.currencies,
                users: isbalancesusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().balances.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "balances",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link balances} model.
 *
 * @param options
 * @returns factory {@link balancesFactoryInterface}
 */
exports.definebalancesFactory = ((options) => {
    return definebalancesFactoryInternal(options, {});
});
exports.definebalancesFactory.withTransientFields = defaultTransientFieldValues => options => definebalancesFactoryInternal(options, defaultTransientFieldValues);
function autoGeneratebannersScalarsOrEnums({ seq }) {
    return {
        image: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "banners", fieldName: "image", isId: false, isUnique: false, seq })
    };
}
function definebannersFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("banners", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratebannersScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver ?? {});
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {};
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().banners.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "banners",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link banners} model.
 *
 * @param options
 * @returns factory {@link bannersFactoryInterface}
 */
exports.definebannersFactory = ((options) => {
    return definebannersFactoryInternal(options ?? {}, {});
});
exports.definebannersFactory.withTransientFields = defaultTransientFieldValues => options => definebannersFactoryInternal(options ?? {}, defaultTransientFieldValues);
function autoGeneratebonusesScalarsOrEnums({ seq }) {
    return {
        name: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "bonuses", fieldName: "name", isId: false, isUnique: false, seq }),
        description: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "bonuses", fieldName: "description", isId: false, isUnique: false, seq }),
        option: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "bonuses", fieldName: "option", isId: false, isUnique: false, seq }),
        slot: (0, internal_1.getScalarFieldValueGenerator)().Boolean({ modelName: "bonuses", fieldName: "slot", isId: false, isUnique: false, seq }),
        casino: (0, internal_1.getScalarFieldValueGenerator)().Boolean({ modelName: "bonuses", fieldName: "casino", isId: false, isUnique: false, seq }),
        status: (0, internal_1.getScalarFieldValueGenerator)().Boolean({ modelName: "bonuses", fieldName: "status", isId: false, isUnique: false, seq }),
        auto_calc: (0, internal_1.getScalarFieldValueGenerator)().Boolean({ modelName: "bonuses", fieldName: "auto_calc", isId: false, isUnique: false, seq }),
        expire_date: (0, internal_1.getScalarFieldValueGenerator)().DateTime({ modelName: "bonuses", fieldName: "expire_date", isId: false, isUnique: false, seq }),
        banner: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "bonuses", fieldName: "banner", isId: false, isUnique: false, seq })
    };
}
function definebonusesFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("bonuses", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratebonusesScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver ?? {});
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {};
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().bonuses.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "bonuses",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link bonuses} model.
 *
 * @param options
 * @returns factory {@link bonusesFactoryInterface}
 */
exports.definebonusesFactory = ((options) => {
    return definebonusesFactoryInternal(options ?? {}, {});
});
exports.definebonusesFactory.withTransientFields = defaultTransientFieldValues => options => definebonusesFactoryInternal(options ?? {}, defaultTransientFieldValues);
function iscasino_logsusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGeneratecasino_logsScalarsOrEnums({ seq }) {
    return {
        product_code: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "casino_logs", fieldName: "product_code", isId: false, isUnique: false, seq }),
        game_type: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "casino_logs", fieldName: "game_type", isId: false, isUnique: false, seq })
    };
}
function definecasino_logsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("casino_logs", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratecasino_logsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                users: iscasino_logsusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().casino_logs.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "casino_logs",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link casino_logs} model.
 *
 * @param options
 * @returns factory {@link casino_logsFactoryInterface}
 */
exports.definecasino_logsFactory = ((options) => {
    return definecasino_logsFactoryInternal(options, {});
});
exports.definecasino_logsFactory.withTransientFields = defaultTransientFieldValues => options => definecasino_logsFactoryInternal(options, defaultTransientFieldValues);
function autoGeneratecurrenciesScalarsOrEnums({ seq }) {
    return {
        code: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "currencies", fieldName: "code", isId: false, isUnique: false, seq }),
        name: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "currencies", fieldName: "name", isId: false, isUnique: false, seq })
    };
}
function definecurrenciesFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("currencies", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratecurrenciesScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver ?? {});
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {};
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().currencies.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "currencies",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link currencies} model.
 *
 * @param options
 * @returns factory {@link currenciesFactoryInterface}
 */
exports.definecurrenciesFactory = ((options) => {
    return definecurrenciesFactoryInternal(options ?? {}, {});
});
exports.definecurrenciesFactory.withTransientFields = defaultTransientFieldValues => options => definecurrenciesFactoryInternal(options ?? {}, defaultTransientFieldValues);
function isdepositsbalancesFactory(x) {
    return x?._factoryFor === "balances";
}
function isdepositscurrenciesFactory(x) {
    return x?._factoryFor === "currencies";
}
function isdepositsusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGeneratedepositsScalarsOrEnums({ seq }) {
    return {
        currency: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "deposits", fieldName: "currency", isId: false, isUnique: false, seq }),
        status: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "deposits", fieldName: "status", isId: false, isUnique: false, seq }),
        payin_type: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "deposits", fieldName: "payin_type", isId: false, isUnique: false, seq })
    };
}
function definedepositsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("deposits", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratedepositsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                balances: isdepositsbalancesFactory(defaultData.balances) ? {
                    create: await defaultData.balances.build()
                } : defaultData.balances,
                currencies: isdepositscurrenciesFactory(defaultData.currencies) ? {
                    create: await defaultData.currencies.build()
                } : defaultData.currencies,
                users: isdepositsusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().deposits.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "deposits",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link deposits} model.
 *
 * @param options
 * @returns factory {@link depositsFactoryInterface}
 */
exports.definedepositsFactory = ((options) => {
    return definedepositsFactoryInternal(options, {});
});
exports.definedepositsFactory.withTransientFields = defaultTransientFieldValues => options => definedepositsFactoryInternal(options, defaultTransientFieldValues);
function autoGenerategamesScalarsOrEnums({ seq }) {
    return {
        game_code: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "games", fieldName: "game_code", isId: false, isUnique: false, seq }),
        game_name: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "games", fieldName: "game_name", isId: false, isUnique: false, seq }),
        game_type: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "games", fieldName: "game_type", isId: false, isUnique: false, seq })
    };
}
function definegamesFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("games", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGenerategamesScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver ?? {});
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {};
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().games.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "games",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link games} model.
 *
 * @param options
 * @returns factory {@link gamesFactoryInterface}
 */
exports.definegamesFactory = ((options) => {
    return definegamesFactoryInternal(options ?? {}, {});
});
exports.definegamesFactory.withTransientFields = defaultTransientFieldValues => options => definegamesFactoryInternal(options ?? {}, defaultTransientFieldValues);
function isgs_pay_deposit_logsdepositsFactory(x) {
    return x?._factoryFor === "deposits";
}
function isgs_pay_deposit_logsusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGenerategs_pay_deposit_logsScalarsOrEnums({ seq }) {
    return {
        merchant_ref: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "gs_pay_deposit_logs", fieldName: "merchant_ref", isId: false, isUnique: false, seq }),
        system_ref: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "gs_pay_deposit_logs", fieldName: "system_ref", isId: false, isUnique: false, seq }),
        status: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "gs_pay_deposit_logs", fieldName: "status", isId: false, isUnique: false, seq }),
        product: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "gs_pay_deposit_logs", fieldName: "product", isId: false, isUnique: false, seq })
    };
}
function definegs_pay_deposit_logsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("gs_pay_deposit_logs", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGenerategs_pay_deposit_logsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                deposits: isgs_pay_deposit_logsdepositsFactory(defaultData.deposits) ? {
                    create: await defaultData.deposits.build()
                } : defaultData.deposits,
                users: isgs_pay_deposit_logsusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().gs_pay_deposit_logs.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "gs_pay_deposit_logs",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link gs_pay_deposit_logs} model.
 *
 * @param options
 * @returns factory {@link gs_pay_deposit_logsFactoryInterface}
 */
exports.definegs_pay_deposit_logsFactory = ((options) => {
    return definegs_pay_deposit_logsFactoryInternal(options, {});
});
exports.definegs_pay_deposit_logsFactory.withTransientFields = defaultTransientFieldValues => options => definegs_pay_deposit_logsFactoryInternal(options, defaultTransientFieldValues);
function isgs_pay_withdraw_logsusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGenerategs_pay_withdraw_logsScalarsOrEnums({ seq }) {
    return {
        merchant_ref: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "gs_pay_withdraw_logs", fieldName: "merchant_ref", isId: false, isUnique: false, seq }),
        system_ref: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "gs_pay_withdraw_logs", fieldName: "system_ref", isId: false, isUnique: false, seq }),
        status: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "gs_pay_withdraw_logs", fieldName: "status", isId: false, isUnique: false, seq }),
        product: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "gs_pay_withdraw_logs", fieldName: "product", isId: false, isUnique: false, seq })
    };
}
function definegs_pay_withdraw_logsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("gs_pay_withdraw_logs", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGenerategs_pay_withdraw_logsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                users: isgs_pay_withdraw_logsusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().gs_pay_withdraw_logs.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "gs_pay_withdraw_logs",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link gs_pay_withdraw_logs} model.
 *
 * @param options
 * @returns factory {@link gs_pay_withdraw_logsFactoryInterface}
 */
exports.definegs_pay_withdraw_logsFactory = ((options) => {
    return definegs_pay_withdraw_logsFactoryInternal(options, {});
});
exports.definegs_pay_withdraw_logsFactory.withTransientFields = defaultTransientFieldValues => options => definegs_pay_withdraw_logsFactoryInternal(options, defaultTransientFieldValues);
function autoGeneratehelpsScalarsOrEnums({ seq }) {
    return {
        slug: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "helps", fieldName: "slug", isId: false, isUnique: true, seq }),
        title: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "helps", fieldName: "title", isId: false, isUnique: false, seq }),
        lang: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "helps", fieldName: "lang", isId: false, isUnique: true, seq }),
        content: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "helps", fieldName: "content", isId: false, isUnique: false, seq })
    };
}
function definehelpsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("helps", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratehelpsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver ?? {});
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {};
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().helps.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "helps",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link helps} model.
 *
 * @param options
 * @returns factory {@link helpsFactoryInterface}
 */
exports.definehelpsFactory = ((options) => {
    return definehelpsFactoryInternal(options ?? {}, {});
});
exports.definehelpsFactory.withTransientFields = defaultTransientFieldValues => options => definehelpsFactoryInternal(options ?? {}, defaultTransientFieldValues);
function iskycsusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGeneratekycsScalarsOrEnums({ seq }) {
    return {
        front_img: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "kycs", fieldName: "front_img", isId: false, isUnique: false, seq })
    };
}
function definekycsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("kycs", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratekycsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                users: iskycsusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().kycs.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "kycs",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link kycs} model.
 *
 * @param options
 * @returns factory {@link kycsFactoryInterface}
 */
exports.definekycsFactory = ((options) => {
    return definekycsFactoryInternal(options, {});
});
exports.definekycsFactory.withTransientFields = defaultTransientFieldValues => options => definekycsFactoryInternal(options, defaultTransientFieldValues);
function autoGeneratenotificationsScalarsOrEnums({ seq }) {
    return {
        title: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "notifications", fieldName: "title", isId: false, isUnique: false, seq }),
        content: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "notifications", fieldName: "content", isId: false, isUnique: false, seq }),
        category: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "notifications", fieldName: "category", isId: false, isUnique: false, seq })
    };
}
function definenotificationsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("notifications", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratenotificationsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver ?? {});
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {};
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().notifications.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "notifications",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link notifications} model.
 *
 * @param options
 * @returns factory {@link notificationsFactoryInterface}
 */
exports.definenotificationsFactory = ((options) => {
    return definenotificationsFactoryInternal(options ?? {}, {});
});
exports.definenotificationsFactory.withTransientFields = defaultTransientFieldValues => options => definenotificationsFactoryInternal(options ?? {}, defaultTransientFieldValues);
function autoGeneratenowpay_currenciesScalarsOrEnums({ seq }) {
    return {
        id: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "nowpay_currencies", fieldName: "id", isId: true, isUnique: false, seq }),
        code: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_currencies", fieldName: "code", isId: false, isUnique: false, seq }),
        name: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_currencies", fieldName: "name", isId: false, isUnique: false, seq }),
        enable: (0, internal_1.getScalarFieldValueGenerator)().Boolean({ modelName: "nowpay_currencies", fieldName: "enable", isId: false, isUnique: false, seq }),
        wallet_regex: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_currencies", fieldName: "wallet_regex", isId: false, isUnique: false, seq }),
        priority: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "nowpay_currencies", fieldName: "priority", isId: false, isUnique: false, seq }),
        extra_id_exists: (0, internal_1.getScalarFieldValueGenerator)().Boolean({ modelName: "nowpay_currencies", fieldName: "extra_id_exists", isId: false, isUnique: false, seq }),
        logo_url: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_currencies", fieldName: "logo_url", isId: false, isUnique: false, seq }),
        track: (0, internal_1.getScalarFieldValueGenerator)().Boolean({ modelName: "nowpay_currencies", fieldName: "track", isId: false, isUnique: false, seq }),
        cg_id: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_currencies", fieldName: "cg_id", isId: false, isUnique: false, seq }),
        is_maxlimit: (0, internal_1.getScalarFieldValueGenerator)().Boolean({ modelName: "nowpay_currencies", fieldName: "is_maxlimit", isId: false, isUnique: false, seq })
    };
}
function definenowpay_currenciesFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("nowpay_currencies", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratenowpay_currenciesScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver ?? {});
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {};
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().nowpay_currencies.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "nowpay_currencies",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link nowpay_currencies} model.
 *
 * @param options
 * @returns factory {@link nowpay_currenciesFactoryInterface}
 */
exports.definenowpay_currenciesFactory = ((options) => {
    return definenowpay_currenciesFactoryInternal(options ?? {}, {});
});
exports.definenowpay_currenciesFactory.withTransientFields = defaultTransientFieldValues => options => definenowpay_currenciesFactoryInternal(options ?? {}, defaultTransientFieldValues);
function isnowpay_deposit_logsdepositsFactory(x) {
    return x?._factoryFor === "deposits";
}
function isnowpay_deposit_logsusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGeneratenowpay_deposit_logsScalarsOrEnums({ seq }) {
    return {
        payment_id: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_deposit_logs", fieldName: "payment_id", isId: false, isUnique: false, seq }),
        payment_status: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_deposit_logs", fieldName: "payment_status", isId: false, isUnique: false, seq }),
        pay_address: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_deposit_logs", fieldName: "pay_address", isId: false, isUnique: false, seq }),
        price_currency: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_deposit_logs", fieldName: "price_currency", isId: false, isUnique: false, seq }),
        pay_currency: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_deposit_logs", fieldName: "pay_currency", isId: false, isUnique: false, seq }),
        order_id: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_deposit_logs", fieldName: "order_id", isId: false, isUnique: false, seq }),
        order_description: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_deposit_logs", fieldName: "order_description", isId: false, isUnique: false, seq }),
        purchase_id: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_deposit_logs", fieldName: "purchase_id", isId: false, isUnique: false, seq }),
        ipn_callback_url: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_deposit_logs", fieldName: "ipn_callback_url", isId: false, isUnique: false, seq }),
        expiration_estimate_date: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_deposit_logs", fieldName: "expiration_estimate_date", isId: false, isUnique: false, seq }),
        valid_until: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_deposit_logs", fieldName: "valid_until", isId: false, isUnique: false, seq }),
        is_fixed_rate: (0, internal_1.getScalarFieldValueGenerator)().Boolean({ modelName: "nowpay_deposit_logs", fieldName: "is_fixed_rate", isId: false, isUnique: false, seq }),
        is_fee_paid_by_user: (0, internal_1.getScalarFieldValueGenerator)().Boolean({ modelName: "nowpay_deposit_logs", fieldName: "is_fee_paid_by_user", isId: false, isUnique: false, seq }),
        type: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_deposit_logs", fieldName: "type", isId: false, isUnique: false, seq }),
        product: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_deposit_logs", fieldName: "product", isId: false, isUnique: false, seq }),
        origin_ip: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "nowpay_deposit_logs", fieldName: "origin_ip", isId: false, isUnique: false, seq })
    };
}
function definenowpay_deposit_logsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("nowpay_deposit_logs", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratenowpay_deposit_logsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                deposits: isnowpay_deposit_logsdepositsFactory(defaultData.deposits) ? {
                    create: await defaultData.deposits.build()
                } : defaultData.deposits,
                users: isnowpay_deposit_logsusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().nowpay_deposit_logs.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "nowpay_deposit_logs",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link nowpay_deposit_logs} model.
 *
 * @param options
 * @returns factory {@link nowpay_deposit_logsFactoryInterface}
 */
exports.definenowpay_deposit_logsFactory = ((options) => {
    return definenowpay_deposit_logsFactoryInternal(options, {});
});
exports.definenowpay_deposit_logsFactory.withTransientFields = defaultTransientFieldValues => options => definenowpay_deposit_logsFactoryInternal(options, defaultTransientFieldValues);
function isotpsusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGenerateotpsScalarsOrEnums({ seq }) {
    return {
        code: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "otps", fieldName: "code", isId: false, isUnique: false, seq }),
        type: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "otps", fieldName: "type", isId: false, isUnique: false, seq }),
        data: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "otps", fieldName: "data", isId: false, isUnique: false, seq }),
        expire_time: (0, internal_1.getScalarFieldValueGenerator)().DateTime({ modelName: "otps", fieldName: "expire_time", isId: false, isUnique: false, seq })
    };
}
function defineotpsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("otps", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGenerateotpsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver ?? {});
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                users: isotpsusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().otps.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "otps",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link otps} model.
 *
 * @param options
 * @returns factory {@link otpsFactoryInterface}
 */
exports.defineotpsFactory = ((options) => {
    return defineotpsFactoryInternal(options ?? {}, {});
});
exports.defineotpsFactory.withTransientFields = defaultTransientFieldValues => options => defineotpsFactoryInternal(options ?? {}, defaultTransientFieldValues);
function ispassword_logsusers_password_logs_actor_idTousersFactory(x) {
    return x?._factoryFor === "users";
}
function ispassword_logsusers_password_logs_user_idTousersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGeneratepassword_logsScalarsOrEnums({ seq }) {
    return {
        user_agent: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "password_logs", fieldName: "user_agent", isId: false, isUnique: false, seq }),
        device: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "password_logs", fieldName: "device", isId: false, isUnique: false, seq })
    };
}
function definepassword_logsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("password_logs", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratepassword_logsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                users_password_logs_actor_idTousers: ispassword_logsusers_password_logs_actor_idTousersFactory(defaultData.users_password_logs_actor_idTousers) ? {
                    create: await defaultData.users_password_logs_actor_idTousers.build()
                } : defaultData.users_password_logs_actor_idTousers,
                users_password_logs_user_idTousers: ispassword_logsusers_password_logs_user_idTousersFactory(defaultData.users_password_logs_user_idTousers) ? {
                    create: await defaultData.users_password_logs_user_idTousers.build()
                } : defaultData.users_password_logs_user_idTousers
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().password_logs.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "password_logs",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link password_logs} model.
 *
 * @param options
 * @returns factory {@link password_logsFactoryInterface}
 */
exports.definepassword_logsFactory = ((options) => {
    return definepassword_logsFactoryInternal(options, {});
});
exports.definepassword_logsFactory.withTransientFields = defaultTransientFieldValues => options => definepassword_logsFactoryInternal(options, defaultTransientFieldValues);
function isplayer_bonusesbonusesFactory(x) {
    return x?._factoryFor === "bonuses";
}
function isplayer_bonusesusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGenerateplayer_bonusesScalarsOrEnums({ seq }) {
    return {};
}
function defineplayer_bonusesFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("player_bonuses", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGenerateplayer_bonusesScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                bonuses: isplayer_bonusesbonusesFactory(defaultData.bonuses) ? {
                    create: await defaultData.bonuses.build()
                } : defaultData.bonuses,
                users: isplayer_bonusesusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().player_bonuses.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "player_bonuses",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link player_bonuses} model.
 *
 * @param options
 * @returns factory {@link player_bonusesFactoryInterface}
 */
exports.defineplayer_bonusesFactory = ((options) => {
    return defineplayer_bonusesFactoryInternal(options, {});
});
exports.defineplayer_bonusesFactory.withTransientFields = defaultTransientFieldValues => options => defineplayer_bonusesFactoryInternal(options, defaultTransientFieldValues);
function ispreferencesusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGeneratepreferencesScalarsOrEnums({ seq }) {
    return {};
}
function definepreferencesFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("preferences", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratepreferencesScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                users: ispreferencesusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().preferences.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "preferences",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link preferences} model.
 *
 * @param options
 * @returns factory {@link preferencesFactoryInterface}
 */
exports.definepreferencesFactory = ((options) => {
    return definepreferencesFactoryInternal(options, {});
});
exports.definepreferencesFactory.withTransientFields = defaultTransientFieldValues => options => definepreferencesFactoryInternal(options, defaultTransientFieldValues);
function autoGenerateprovidersScalarsOrEnums({ seq }) {
    return {
        provider: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "providers", fieldName: "provider", isId: false, isUnique: false, seq }),
        provider_id: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "providers", fieldName: "provider_id", isId: false, isUnique: false, seq }),
        product_id: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "providers", fieldName: "product_id", isId: false, isUnique: false, seq }),
        product_code: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "providers", fieldName: "product_code", isId: false, isUnique: false, seq }),
        game_type: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "providers", fieldName: "game_type", isId: false, isUnique: false, seq }),
        product_title: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "providers", fieldName: "product_title", isId: false, isUnique: false, seq }),
        status: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "providers", fieldName: "status", isId: false, isUnique: false, seq })
    };
}
function defineprovidersFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("providers", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGenerateprovidersScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver ?? {});
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {};
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().providers.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "providers",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link providers} model.
 *
 * @param options
 * @returns factory {@link providersFactoryInterface}
 */
exports.defineprovidersFactory = ((options) => {
    return defineprovidersFactoryInternal(options ?? {}, {});
});
exports.defineprovidersFactory.withTransientFields = defaultTransientFieldValues => options => defineprovidersFactoryInternal(options ?? {}, defaultTransientFieldValues);
function isreferral_codesusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGeneratereferral_codesScalarsOrEnums({ seq }) {
    return {
        code: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "referral_codes", fieldName: "code", isId: false, isUnique: true, seq })
    };
}
function definereferral_codesFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("referral_codes", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratereferral_codesScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                users: isreferral_codesusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().referral_codes.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "referral_codes",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link referral_codes} model.
 *
 * @param options
 * @returns factory {@link referral_codesFactoryInterface}
 */
exports.definereferral_codesFactory = ((options) => {
    return definereferral_codesFactoryInternal(options, {});
});
exports.definereferral_codesFactory.withTransientFields = defaultTransientFieldValues => options => definereferral_codesFactoryInternal(options, defaultTransientFieldValues);
function issessionsusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGeneratesessionsScalarsOrEnums({ seq }) {
    return {
        token: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "sessions", fieldName: "token", isId: false, isUnique: false, seq }),
        expired_time: (0, internal_1.getScalarFieldValueGenerator)().DateTime({ modelName: "sessions", fieldName: "expired_time", isId: false, isUnique: false, seq })
    };
}
function definesessionsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("sessions", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratesessionsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                users: issessionsusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().sessions.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "sessions",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link sessions} model.
 *
 * @param options
 * @returns factory {@link sessionsFactoryInterface}
 */
exports.definesessionsFactory = ((options) => {
    return definesessionsFactoryInternal(options, {});
});
exports.definesessionsFactory.withTransientFields = defaultTransientFieldValues => options => definesessionsFactoryInternal(options, defaultTransientFieldValues);
function autoGeneratesettingsScalarsOrEnums({ seq }) {
    return {};
}
function definesettingsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("settings", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratesettingsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver ?? {});
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {};
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().settings.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "settings",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link settings} model.
 *
 * @param options
 * @returns factory {@link settingsFactoryInterface}
 */
exports.definesettingsFactory = ((options) => {
    return definesettingsFactoryInternal(options ?? {}, {});
});
exports.definesettingsFactory.withTransientFields = defaultTransientFieldValues => options => definesettingsFactoryInternal(options ?? {}, defaultTransientFieldValues);
function autoGeneratesportsScalarsOrEnums({ seq }) {
    return {
        provider: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "sports", fieldName: "provider", isId: false, isUnique: false, seq }),
        game_type: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "sports", fieldName: "game_type", isId: false, isUnique: false, seq }),
        product_title: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "sports", fieldName: "product_title", isId: false, isUnique: false, seq }),
        provider_id: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "sports", fieldName: "provider_id", isId: false, isUnique: false, seq }),
        product_id: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "sports", fieldName: "product_id", isId: false, isUnique: false, seq }),
        product_code: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "sports", fieldName: "product_code", isId: false, isUnique: false, seq }),
        status: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "sports", fieldName: "status", isId: false, isUnique: false, seq })
    };
}
function definesportsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("sports", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratesportsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver ?? {});
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {};
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().sports.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "sports",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link sports} model.
 *
 * @param options
 * @returns factory {@link sportsFactoryInterface}
 */
exports.definesportsFactory = ((options) => {
    return definesportsFactoryInternal(options ?? {}, {});
});
exports.definesportsFactory.withTransientFields = defaultTransientFieldValues => options => definesportsFactoryInternal(options ?? {}, defaultTransientFieldValues);
function istransactionsusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGeneratetransactionsScalarsOrEnums({ seq }) {
    return {
        currency_name: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "transactions", fieldName: "currency_name", isId: false, isUnique: false, seq }),
        type: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "transactions", fieldName: "type", isId: false, isUnique: false, seq })
    };
}
function definetransactionsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("transactions", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratetransactionsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                users: istransactionsusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().transactions.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "transactions",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link transactions} model.
 *
 * @param options
 * @returns factory {@link transactionsFactoryInterface}
 */
exports.definetransactionsFactory = ((options) => {
    return definetransactionsFactoryInternal(options, {});
});
exports.definetransactionsFactory.withTransientFields = defaultTransientFieldValues => options => definetransactionsFactoryInternal(options, defaultTransientFieldValues);
function isuserscurrenciesFactory(x) {
    return x?._factoryFor === "currencies";
}
function isusersusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGenerateusersScalarsOrEnums({ seq }) {
    return {
        username: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "users", fieldName: "username", isId: false, isUnique: true, seq }),
        email: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "users", fieldName: "email", isId: false, isUnique: false, seq }),
        currency: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "users", fieldName: "currency", isId: false, isUnique: false, seq }),
        password: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "users", fieldName: "password", isId: false, isUnique: false, seq })
    };
}
function defineusersFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("users", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGenerateusersScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver ?? {});
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                currencies: isuserscurrenciesFactory(defaultData.currencies) ? {
                    create: await defaultData.currencies.build()
                } : defaultData.currencies,
                users: isusersusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().users.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "users",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link users} model.
 *
 * @param options
 * @returns factory {@link usersFactoryInterface}
 */
exports.defineusersFactory = ((options) => {
    return defineusersFactoryInternal(options ?? {}, {});
});
exports.defineusersFactory.withTransientFields = defaultTransientFieldValues => options => defineusersFactoryInternal(options ?? {}, defaultTransientFieldValues);
function isvip_cashbacksusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGeneratevip_cashbacksScalarsOrEnums({ seq }) {
    return {
        tiers_name: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "vip_cashbacks", fieldName: "tiers_name", isId: false, isUnique: false, seq }),
        currency: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "vip_cashbacks", fieldName: "currency", isId: false, isUnique: false, seq }),
        type: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "vip_cashbacks", fieldName: "type", isId: false, isUnique: false, seq })
    };
}
function definevip_cashbacksFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("vip_cashbacks", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratevip_cashbacksScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                users: isvip_cashbacksusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().vip_cashbacks.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "vip_cashbacks",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link vip_cashbacks} model.
 *
 * @param options
 * @returns factory {@link vip_cashbacksFactoryInterface}
 */
exports.definevip_cashbacksFactory = ((options) => {
    return definevip_cashbacksFactoryInternal(options, {});
});
exports.definevip_cashbacksFactory.withTransientFields = defaultTransientFieldValues => options => definevip_cashbacksFactoryInternal(options, defaultTransientFieldValues);
function isvip_level_up_bonusesusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGeneratevip_level_up_bonusesScalarsOrEnums({ seq }) {
    return {
        claimed: (0, internal_1.getScalarFieldValueGenerator)().Boolean({ modelName: "vip_level_up_bonuses", fieldName: "claimed", isId: false, isUnique: false, seq }),
        level_name: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "vip_level_up_bonuses", fieldName: "level_name", isId: false, isUnique: false, seq }),
        level_xp: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "vip_level_up_bonuses", fieldName: "level_xp", isId: false, isUnique: false, seq })
    };
}
function definevip_level_up_bonusesFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("vip_level_up_bonuses", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratevip_level_up_bonusesScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                users: isvip_level_up_bonusesusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().vip_level_up_bonuses.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "vip_level_up_bonuses",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link vip_level_up_bonuses} model.
 *
 * @param options
 * @returns factory {@link vip_level_up_bonusesFactoryInterface}
 */
exports.definevip_level_up_bonusesFactory = ((options) => {
    return definevip_level_up_bonusesFactoryInternal(options, {});
});
exports.definevip_level_up_bonusesFactory.withTransientFields = defaultTransientFieldValues => options => definevip_level_up_bonusesFactoryInternal(options, defaultTransientFieldValues);
function isvip_levelsvip_tiersFactory(x) {
    return x?._factoryFor === "vip_tiers";
}
function autoGeneratevip_levelsScalarsOrEnums({ seq }) {
    return {
        level_name: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "vip_levels", fieldName: "level_name", isId: false, isUnique: false, seq }),
        xp: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "vip_levels", fieldName: "xp", isId: false, isUnique: false, seq })
    };
}
function definevip_levelsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("vip_levels", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratevip_levelsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                vip_tiers: isvip_levelsvip_tiersFactory(defaultData.vip_tiers) ? {
                    create: await defaultData.vip_tiers.build()
                } : defaultData.vip_tiers
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().vip_levels.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "vip_levels",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link vip_levels} model.
 *
 * @param options
 * @returns factory {@link vip_levelsFactoryInterface}
 */
exports.definevip_levelsFactory = ((options) => {
    return definevip_levelsFactoryInternal(options, {});
});
exports.definevip_levelsFactory.withTransientFields = defaultTransientFieldValues => options => definevip_levelsFactoryInternal(options, defaultTransientFieldValues);
function isvip_spin_prizesvip_tiersFactory(x) {
    return x?._factoryFor === "vip_tiers";
}
function autoGeneratevip_spin_prizesScalarsOrEnums({ seq }) {
    return {
        prizes: (0, internal_1.getScalarFieldValueGenerator)().Json({ modelName: "vip_spin_prizes", fieldName: "prizes", isId: false, isUnique: false, seq })
    };
}
function definevip_spin_prizesFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("vip_spin_prizes", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratevip_spin_prizesScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                vip_tiers: isvip_spin_prizesvip_tiersFactory(defaultData.vip_tiers) ? {
                    create: await defaultData.vip_tiers.build()
                } : defaultData.vip_tiers
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().vip_spin_prizes.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "vip_spin_prizes",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link vip_spin_prizes} model.
 *
 * @param options
 * @returns factory {@link vip_spin_prizesFactoryInterface}
 */
exports.definevip_spin_prizesFactory = ((options) => {
    return definevip_spin_prizesFactoryInternal(options, {});
});
exports.definevip_spin_prizesFactory.withTransientFields = defaultTransientFieldValues => options => definevip_spin_prizesFactoryInternal(options, defaultTransientFieldValues);
function isvip_spin_rewardsusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGeneratevip_spin_rewardsScalarsOrEnums({ seq }) {
    return {
        currency: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "vip_spin_rewards", fieldName: "currency", isId: false, isUnique: false, seq })
    };
}
function definevip_spin_rewardsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("vip_spin_rewards", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratevip_spin_rewardsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                users: isvip_spin_rewardsusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().vip_spin_rewards.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "vip_spin_rewards",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link vip_spin_rewards} model.
 *
 * @param options
 * @returns factory {@link vip_spin_rewardsFactoryInterface}
 */
exports.definevip_spin_rewardsFactory = ((options) => {
    return definevip_spin_rewardsFactoryInternal(options, {});
});
exports.definevip_spin_rewardsFactory.withTransientFields = defaultTransientFieldValues => options => definevip_spin_rewardsFactoryInternal(options, defaultTransientFieldValues);
function autoGeneratevip_tiersScalarsOrEnums({ seq }) {
    return {
        tiers_name: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "vip_tiers", fieldName: "tiers_name", isId: false, isUnique: true, seq }),
        icon: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "vip_tiers", fieldName: "icon", isId: false, isUnique: false, seq }),
        order: (0, internal_1.getScalarFieldValueGenerator)().Int({ modelName: "vip_tiers", fieldName: "order", isId: false, isUnique: false, seq })
    };
}
function definevip_tiersFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("vip_tiers", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratevip_tiersScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver ?? {});
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {};
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().vip_tiers.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "vip_tiers",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link vip_tiers} model.
 *
 * @param options
 * @returns factory {@link vip_tiersFactoryInterface}
 */
exports.definevip_tiersFactory = ((options) => {
    return definevip_tiersFactoryInternal(options ?? {}, {});
});
exports.definevip_tiersFactory.withTransientFields = defaultTransientFieldValues => options => definevip_tiersFactoryInternal(options ?? {}, defaultTransientFieldValues);
function iswithdrawscurrenciesFactory(x) {
    return x?._factoryFor === "currencies";
}
function iswithdrawsusersFactory(x) {
    return x?._factoryFor === "users";
}
function autoGeneratewithdrawsScalarsOrEnums({ seq }) {
    return {
        currency: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "withdraws", fieldName: "currency", isId: false, isUnique: false, seq }),
        status: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "withdraws", fieldName: "status", isId: false, isUnique: false, seq }),
        payout_type: (0, internal_1.getScalarFieldValueGenerator)().String({ modelName: "withdraws", fieldName: "payout_type", isId: false, isUnique: false, seq })
    };
}
function definewithdrawsFactoryInternal({ defaultData: defaultDataResolver, onAfterBuild, onBeforeCreate, onAfterCreate, traits: traitsDefs = {} }, defaultTransientFieldValues) {
    const getFactoryWithTraits = (traitKeys = []) => {
        const seqKey = {};
        const getSeq = () => (0, internal_1.getSequenceCounter)(seqKey);
        const screen = (0, internal_1.createScreener)("withdraws", modelFieldDefinitions);
        const handleAfterBuild = (0, internal_1.createCallbackChain)([
            onAfterBuild,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterBuild),
        ]);
        const handleBeforeCreate = (0, internal_1.createCallbackChain)([
            ...traitKeys.slice().reverse().map(traitKey => traitsDefs[traitKey]?.onBeforeCreate),
            onBeforeCreate,
        ]);
        const handleAfterCreate = (0, internal_1.createCallbackChain)([
            onAfterCreate,
            ...traitKeys.map(traitKey => traitsDefs[traitKey]?.onAfterCreate),
        ]);
        const build = async (inputData = {}) => {
            const seq = getSeq();
            const requiredScalarData = autoGeneratewithdrawsScalarsOrEnums({ seq });
            const resolveValue = (0, internal_1.normalizeResolver)(defaultDataResolver);
            const [transientFields, filteredInputData] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            const resolverInput = { seq, ...transientFields };
            const defaultData = await traitKeys.reduce(async (queue, traitKey) => {
                const acc = await queue;
                const resolveTraitValue = (0, internal_1.normalizeResolver)(traitsDefs[traitKey]?.data ?? {});
                const traitData = await resolveTraitValue(resolverInput);
                return {
                    ...acc,
                    ...traitData,
                };
            }, resolveValue(resolverInput));
            const defaultAssociations = {
                currencies: iswithdrawscurrenciesFactory(defaultData.currencies) ? {
                    create: await defaultData.currencies.build()
                } : defaultData.currencies,
                users: iswithdrawsusersFactory(defaultData.users) ? {
                    create: await defaultData.users.build()
                } : defaultData.users
            };
            const data = { ...requiredScalarData, ...defaultData, ...defaultAssociations, ...filteredInputData };
            await handleAfterBuild(data, transientFields);
            return data;
        };
        const buildList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => build(data)));
        const pickForConnect = (inputData) => ({
            id: inputData.id
        });
        const create = async (inputData = {}) => {
            const data = await build({ ...inputData }).then(screen);
            const [transientFields] = (0, internal_1.destructure)(defaultTransientFieldValues, inputData);
            await handleBeforeCreate(data, transientFields);
            const createdData = await getClient().withdraws.create({ data });
            await handleAfterCreate(createdData, transientFields);
            return createdData;
        };
        const createList = (...args) => Promise.all((0, internal_1.normalizeList)(...args).map(data => create(data)));
        const createForConnect = (inputData = {}) => create(inputData).then(pickForConnect);
        return {
            _factoryFor: "withdraws",
            build,
            buildList,
            buildCreateInput: build,
            pickForConnect,
            create,
            createList,
            createForConnect,
        };
    };
    const factory = getFactoryWithTraits();
    const useTraits = (name, ...names) => {
        return getFactoryWithTraits([name, ...names]);
    };
    return {
        ...factory,
        use: useTraits,
    };
}
/**
 * Define factory for {@link withdraws} model.
 *
 * @param options
 * @returns factory {@link withdrawsFactoryInterface}
 */
exports.definewithdrawsFactory = ((options) => {
    return definewithdrawsFactoryInternal(options, {});
});
exports.definewithdrawsFactory.withTransientFields = defaultTransientFieldValues => options => definewithdrawsFactoryInternal(options, defaultTransientFieldValues);
