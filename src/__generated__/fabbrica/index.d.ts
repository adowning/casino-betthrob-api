import type { affiliate_logs } from "../../prisma/client.js";
import type { affiliates } from "../../prisma/client.js";
import type { ag_categories } from "../../prisma/client.js";
import type { ag_games } from "../../prisma/client.js";
import type { ag_logs } from "../../prisma/client.js";
import type { ag_payin_logs } from "../../prisma/client.js";
import type { ag_payout_logs } from "../../prisma/client.js";
import type { auth_logs } from "../../prisma/client.js";
import type { balances } from "../../prisma/client.js";
import type { banners } from "../../prisma/client.js";
import type { bonuses } from "../../prisma/client.js";
import type { casino_logs } from "../../prisma/client.js";
import type { currencies } from "../../prisma/client.js";
import type { deposits } from "../../prisma/client.js";
import type { games } from "../../prisma/client.js";
import type { gs_pay_deposit_logs } from "../../prisma/client.js";
import type { gs_pay_withdraw_logs } from "../../prisma/client.js";
import type { helps } from "../../prisma/client.js";
import type { kycs } from "../../prisma/client.js";
import type { notifications } from "../../prisma/client.js";
import type { nowpay_currencies } from "../../prisma/client.js";
import type { nowpay_deposit_logs } from "../../prisma/client.js";
import type { otps } from "../../prisma/client.js";
import type { password_logs } from "../../prisma/client.js";
import type { player_bonuses } from "../../prisma/client.js";
import type { preferences } from "../../prisma/client.js";
import type { providers } from "../../prisma/client.js";
import type { referral_codes } from "../../prisma/client.js";
import type { sessions } from "../../prisma/client.js";
import type { settings } from "../../prisma/client.js";
import type { sports } from "../../prisma/client.js";
import type { transactions } from "../../prisma/client.js";
import type { users } from "../../prisma/client.js";
import type { vip_cashbacks } from "../../prisma/client.js";
import type { vip_level_up_bonuses } from "../../prisma/client.js";
import type { vip_levels } from "../../prisma/client.js";
import type { vip_spin_prizes } from "../../prisma/client.js";
import type { vip_spin_rewards } from "../../prisma/client.js";
import type { vip_tiers } from "../../prisma/client.js";
import type { withdraws } from "../../prisma/client.js";
import type { Prisma } from "../../prisma/client.js";
import type { Resolver } from "@quramy/prisma-fabbrica/lib/internal";
export { resetSequence, registerScalarFieldValueGenerator, resetScalarFieldValueGenerator } from "@quramy/prisma-fabbrica/lib/internal";
type BuildDataOptions<TTransients extends Record<string, unknown>> = {
    readonly seq: number;
} & TTransients;
type TraitName = string | symbol;
type CallbackDefineOptions<TCreated, TCreateInput, TTransients extends Record<string, unknown>> = {
    onAfterBuild?: (createInput: TCreateInput, transientFields: TTransients) => void | PromiseLike<void>;
    onBeforeCreate?: (createInput: TCreateInput, transientFields: TTransients) => void | PromiseLike<void>;
    onAfterCreate?: (created: TCreated, transientFields: TTransients) => void | PromiseLike<void>;
};
export declare const initialize: (options: import("@quramy/prisma-fabbrica/lib/initialize.js").InitializeOptions) => void;
type affiliate_logsaffiliates_affiliate_logs_child_idToaffiliatesFactory = {
    _factoryFor: "affiliates";
    build: () => PromiseLike<Prisma.affiliatesCreateNestedOneWithoutAffiliate_logs_affiliate_logs_child_idToaffiliatesInput["create"]>;
};
type affiliate_logsaffiliates_affiliate_logs_invitor_idToaffiliatesFactory = {
    _factoryFor: "affiliates";
    build: () => PromiseLike<Prisma.affiliatesCreateNestedOneWithoutAffiliate_logs_affiliate_logs_invitor_idToaffiliatesInput["create"]>;
};
type affiliate_logsFactoryDefineInput = {
    id?: string;
    referral_code?: string;
    currency?: string;
    bet_amount?: number;
    commission_amount?: number;
    commission_wager?: number;
    total_referral_amount?: number;
    referral_amount?: number;
    referral_wager?: number;
    last_vip_level_amount?: number;
    created_at?: Date;
    updated_at?: Date;
    affiliates_affiliate_logs_child_idToaffiliates: affiliate_logsaffiliates_affiliate_logs_child_idToaffiliatesFactory | Prisma.affiliatesCreateNestedOneWithoutAffiliate_logs_affiliate_logs_child_idToaffiliatesInput;
    affiliates_affiliate_logs_invitor_idToaffiliates: affiliate_logsaffiliates_affiliate_logs_invitor_idToaffiliatesFactory | Prisma.affiliatesCreateNestedOneWithoutAffiliate_logs_affiliate_logs_invitor_idToaffiliatesInput;
};
type affiliate_logsTransientFields = Record<string, unknown> & Partial<Record<keyof affiliate_logsFactoryDefineInput, never>>;
type affiliate_logsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<affiliate_logsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<affiliate_logs, Prisma.affiliate_logsCreateInput, TTransients>;
type affiliate_logsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<affiliate_logsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: affiliate_logsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<affiliate_logs, Prisma.affiliate_logsCreateInput, TTransients>;
type affiliate_logsTraitKeys<TOptions extends affiliate_logsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface affiliate_logsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "affiliate_logs";
    build(inputData?: Partial<Prisma.affiliate_logsCreateInput & TTransients>): PromiseLike<Prisma.affiliate_logsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.affiliate_logsCreateInput & TTransients>): PromiseLike<Prisma.affiliate_logsCreateInput>;
    buildList(list: readonly Partial<Prisma.affiliate_logsCreateInput & TTransients>[]): PromiseLike<Prisma.affiliate_logsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.affiliate_logsCreateInput & TTransients>): PromiseLike<Prisma.affiliate_logsCreateInput[]>;
    pickForConnect(inputData: affiliate_logs): Pick<affiliate_logs, "id">;
    create(inputData?: Partial<Prisma.affiliate_logsCreateInput & TTransients>): PromiseLike<affiliate_logs>;
    createList(list: readonly Partial<Prisma.affiliate_logsCreateInput & TTransients>[]): PromiseLike<affiliate_logs[]>;
    createList(count: number, item?: Partial<Prisma.affiliate_logsCreateInput & TTransients>): PromiseLike<affiliate_logs[]>;
    createForConnect(inputData?: Partial<Prisma.affiliate_logsCreateInput & TTransients>): PromiseLike<Pick<affiliate_logs, "id">>;
}
export interface affiliate_logsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends affiliate_logsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): affiliate_logsFactoryInterfaceWithoutTraits<TTransients>;
}
interface affiliate_logsFactoryBuilder {
    <TOptions extends affiliate_logsFactoryDefineOptions>(options: TOptions): affiliate_logsFactoryInterface<{}, affiliate_logsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends affiliate_logsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends affiliate_logsFactoryDefineOptions<TTransients>>(options: TOptions) => affiliate_logsFactoryInterface<TTransients, affiliate_logsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link affiliate_logs} model.
 *
 * @param options
 * @returns factory {@link affiliate_logsFactoryInterface}
 */
export declare const defineaffiliate_logsFactory: affiliate_logsFactoryBuilder;
type affiliatesaffiliatesFactory = {
    _factoryFor: "affiliates";
    build: () => PromiseLike<Prisma.affiliatesCreateNestedOneWithoutOther_affiliatesInput["create"]>;
};
type affiliatesFactoryDefineInput = {
    id?: string;
    username?: string;
    first_name?: string;
    last_name?: string;
    email?: string;
    referral_code?: string;
    path?: Prisma.affiliatesCreatepathInput | Array<string>;
    status?: string;
    role?: string;
    password?: string;
    created_at?: Date;
    updated_at?: Date;
    affiliate_logs_affiliate_logs_child_idToaffiliates?: Prisma.affiliate_logsCreateNestedManyWithoutAffiliates_affiliate_logs_child_idToaffiliatesInput;
    affiliate_logs_affiliate_logs_invitor_idToaffiliates?: Prisma.affiliate_logsCreateNestedManyWithoutAffiliates_affiliate_logs_invitor_idToaffiliatesInput;
    affiliates?: affiliatesaffiliatesFactory | Prisma.affiliatesCreateNestedOneWithoutOther_affiliatesInput;
    other_affiliates?: Prisma.affiliatesCreateNestedManyWithoutAffiliatesInput;
};
type affiliatesTransientFields = Record<string, unknown> & Partial<Record<keyof affiliatesFactoryDefineInput, never>>;
type affiliatesFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<affiliatesFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<affiliates, Prisma.affiliatesCreateInput, TTransients>;
type affiliatesFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData?: Resolver<affiliatesFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: TraitName]: affiliatesFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<affiliates, Prisma.affiliatesCreateInput, TTransients>;
type affiliatesTraitKeys<TOptions extends affiliatesFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface affiliatesFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "affiliates";
    build(inputData?: Partial<Prisma.affiliatesCreateInput & TTransients>): PromiseLike<Prisma.affiliatesCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.affiliatesCreateInput & TTransients>): PromiseLike<Prisma.affiliatesCreateInput>;
    buildList(list: readonly Partial<Prisma.affiliatesCreateInput & TTransients>[]): PromiseLike<Prisma.affiliatesCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.affiliatesCreateInput & TTransients>): PromiseLike<Prisma.affiliatesCreateInput[]>;
    pickForConnect(inputData: affiliates): Pick<affiliates, "id">;
    create(inputData?: Partial<Prisma.affiliatesCreateInput & TTransients>): PromiseLike<affiliates>;
    createList(list: readonly Partial<Prisma.affiliatesCreateInput & TTransients>[]): PromiseLike<affiliates[]>;
    createList(count: number, item?: Partial<Prisma.affiliatesCreateInput & TTransients>): PromiseLike<affiliates[]>;
    createForConnect(inputData?: Partial<Prisma.affiliatesCreateInput & TTransients>): PromiseLike<Pick<affiliates, "id">>;
}
export interface affiliatesFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends affiliatesFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): affiliatesFactoryInterfaceWithoutTraits<TTransients>;
}
interface affiliatesFactoryBuilder {
    <TOptions extends affiliatesFactoryDefineOptions>(options?: TOptions): affiliatesFactoryInterface<{}, affiliatesTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends affiliatesTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends affiliatesFactoryDefineOptions<TTransients>>(options?: TOptions) => affiliatesFactoryInterface<TTransients, affiliatesTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link affiliates} model.
 *
 * @param options
 * @returns factory {@link affiliatesFactoryInterface}
 */
export declare const defineaffiliatesFactory: affiliatesFactoryBuilder;
type ag_categoriesFactoryDefineInput = {
    id?: string;
    category_name?: string;
    category_code?: string;
    status?: string | null;
    created_at?: Date;
    updated_at?: Date;
};
type ag_categoriesTransientFields = Record<string, unknown> & Partial<Record<keyof ag_categoriesFactoryDefineInput, never>>;
type ag_categoriesFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<ag_categoriesFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<ag_categories, Prisma.ag_categoriesCreateInput, TTransients>;
type ag_categoriesFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData?: Resolver<ag_categoriesFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: TraitName]: ag_categoriesFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<ag_categories, Prisma.ag_categoriesCreateInput, TTransients>;
type ag_categoriesTraitKeys<TOptions extends ag_categoriesFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface ag_categoriesFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "ag_categories";
    build(inputData?: Partial<Prisma.ag_categoriesCreateInput & TTransients>): PromiseLike<Prisma.ag_categoriesCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.ag_categoriesCreateInput & TTransients>): PromiseLike<Prisma.ag_categoriesCreateInput>;
    buildList(list: readonly Partial<Prisma.ag_categoriesCreateInput & TTransients>[]): PromiseLike<Prisma.ag_categoriesCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.ag_categoriesCreateInput & TTransients>): PromiseLike<Prisma.ag_categoriesCreateInput[]>;
    pickForConnect(inputData: ag_categories): Pick<ag_categories, "id">;
    create(inputData?: Partial<Prisma.ag_categoriesCreateInput & TTransients>): PromiseLike<ag_categories>;
    createList(list: readonly Partial<Prisma.ag_categoriesCreateInput & TTransients>[]): PromiseLike<ag_categories[]>;
    createList(count: number, item?: Partial<Prisma.ag_categoriesCreateInput & TTransients>): PromiseLike<ag_categories[]>;
    createForConnect(inputData?: Partial<Prisma.ag_categoriesCreateInput & TTransients>): PromiseLike<Pick<ag_categories, "id">>;
}
export interface ag_categoriesFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends ag_categoriesFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): ag_categoriesFactoryInterfaceWithoutTraits<TTransients>;
}
interface ag_categoriesFactoryBuilder {
    <TOptions extends ag_categoriesFactoryDefineOptions>(options?: TOptions): ag_categoriesFactoryInterface<{}, ag_categoriesTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends ag_categoriesTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends ag_categoriesFactoryDefineOptions<TTransients>>(options?: TOptions) => ag_categoriesFactoryInterface<TTransients, ag_categoriesTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link ag_categories} model.
 *
 * @param options
 * @returns factory {@link ag_categoriesFactoryInterface}
 */
export declare const defineag_categoriesFactory: ag_categoriesFactoryBuilder;
type ag_gamesFactoryDefineInput = {
    id?: string;
    game_name?: string;
    game_code?: string;
    game_type?: string | null;
    category_code?: string;
    status?: number;
    state?: boolean;
    order?: number;
    recommend?: boolean;
    own_img?: string | null;
    created_at?: Date;
    updated_at?: Date;
};
type ag_gamesTransientFields = Record<string, unknown> & Partial<Record<keyof ag_gamesFactoryDefineInput, never>>;
type ag_gamesFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<ag_gamesFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<ag_games, Prisma.ag_gamesCreateInput, TTransients>;
type ag_gamesFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData?: Resolver<ag_gamesFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: TraitName]: ag_gamesFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<ag_games, Prisma.ag_gamesCreateInput, TTransients>;
type ag_gamesTraitKeys<TOptions extends ag_gamesFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface ag_gamesFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "ag_games";
    build(inputData?: Partial<Prisma.ag_gamesCreateInput & TTransients>): PromiseLike<Prisma.ag_gamesCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.ag_gamesCreateInput & TTransients>): PromiseLike<Prisma.ag_gamesCreateInput>;
    buildList(list: readonly Partial<Prisma.ag_gamesCreateInput & TTransients>[]): PromiseLike<Prisma.ag_gamesCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.ag_gamesCreateInput & TTransients>): PromiseLike<Prisma.ag_gamesCreateInput[]>;
    pickForConnect(inputData: ag_games): Pick<ag_games, "id">;
    create(inputData?: Partial<Prisma.ag_gamesCreateInput & TTransients>): PromiseLike<ag_games>;
    createList(list: readonly Partial<Prisma.ag_gamesCreateInput & TTransients>[]): PromiseLike<ag_games[]>;
    createList(count: number, item?: Partial<Prisma.ag_gamesCreateInput & TTransients>): PromiseLike<ag_games[]>;
    createForConnect(inputData?: Partial<Prisma.ag_gamesCreateInput & TTransients>): PromiseLike<Pick<ag_games, "id">>;
}
export interface ag_gamesFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends ag_gamesFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): ag_gamesFactoryInterfaceWithoutTraits<TTransients>;
}
interface ag_gamesFactoryBuilder {
    <TOptions extends ag_gamesFactoryDefineOptions>(options?: TOptions): ag_gamesFactoryInterface<{}, ag_gamesTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends ag_gamesTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends ag_gamesFactoryDefineOptions<TTransients>>(options?: TOptions) => ag_gamesFactoryInterface<TTransients, ag_gamesTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link ag_games} model.
 *
 * @param options
 * @returns factory {@link ag_gamesFactoryInterface}
 */
export declare const defineag_gamesFactory: ag_gamesFactoryBuilder;
type ag_logsusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutAg_logsInput["create"]>;
};
type ag_logsFactoryDefineInput = {
    id?: string;
    game_code?: string;
    round_id?: string | null;
    currency_code?: string | null;
    type?: string | null;
    status?: string | null;
    order_no?: string | null;
    bet_amount?: number;
    win_amount?: number;
    is_end?: boolean;
    created_at?: Date;
    updated_at?: Date;
    users: ag_logsusersFactory | Prisma.usersCreateNestedOneWithoutAg_logsInput;
};
type ag_logsTransientFields = Record<string, unknown> & Partial<Record<keyof ag_logsFactoryDefineInput, never>>;
type ag_logsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<ag_logsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<ag_logs, Prisma.ag_logsCreateInput, TTransients>;
type ag_logsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<ag_logsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: ag_logsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<ag_logs, Prisma.ag_logsCreateInput, TTransients>;
type ag_logsTraitKeys<TOptions extends ag_logsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface ag_logsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "ag_logs";
    build(inputData?: Partial<Prisma.ag_logsCreateInput & TTransients>): PromiseLike<Prisma.ag_logsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.ag_logsCreateInput & TTransients>): PromiseLike<Prisma.ag_logsCreateInput>;
    buildList(list: readonly Partial<Prisma.ag_logsCreateInput & TTransients>[]): PromiseLike<Prisma.ag_logsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.ag_logsCreateInput & TTransients>): PromiseLike<Prisma.ag_logsCreateInput[]>;
    pickForConnect(inputData: ag_logs): Pick<ag_logs, "id">;
    create(inputData?: Partial<Prisma.ag_logsCreateInput & TTransients>): PromiseLike<ag_logs>;
    createList(list: readonly Partial<Prisma.ag_logsCreateInput & TTransients>[]): PromiseLike<ag_logs[]>;
    createList(count: number, item?: Partial<Prisma.ag_logsCreateInput & TTransients>): PromiseLike<ag_logs[]>;
    createForConnect(inputData?: Partial<Prisma.ag_logsCreateInput & TTransients>): PromiseLike<Pick<ag_logs, "id">>;
}
export interface ag_logsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends ag_logsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): ag_logsFactoryInterfaceWithoutTraits<TTransients>;
}
interface ag_logsFactoryBuilder {
    <TOptions extends ag_logsFactoryDefineOptions>(options: TOptions): ag_logsFactoryInterface<{}, ag_logsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends ag_logsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends ag_logsFactoryDefineOptions<TTransients>>(options: TOptions) => ag_logsFactoryInterface<TTransients, ag_logsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link ag_logs} model.
 *
 * @param options
 * @returns factory {@link ag_logsFactoryInterface}
 */
export declare const defineag_logsFactory: ag_logsFactoryBuilder;
type ag_payin_logsdepositsFactory = {
    _factoryFor: "deposits";
    build: () => PromiseLike<Prisma.depositsCreateNestedOneWithoutAg_payin_logsInput["create"]>;
};
type ag_payin_logsusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutAg_payin_logsInput["create"]>;
};
type ag_payin_logsFactoryDefineInput = {
    id?: string;
    msg?: string | null;
    status?: number;
    order_status_desc?: string | null;
    amount?: number;
    real_pay_amount?: number;
    merchant_order_id?: string;
    ag_order_id?: string;
    pay_type?: number;
    create_time?: number;
    created_at?: Date;
    updated_at?: Date;
    deposits: ag_payin_logsdepositsFactory | Prisma.depositsCreateNestedOneWithoutAg_payin_logsInput;
    users: ag_payin_logsusersFactory | Prisma.usersCreateNestedOneWithoutAg_payin_logsInput;
};
type ag_payin_logsTransientFields = Record<string, unknown> & Partial<Record<keyof ag_payin_logsFactoryDefineInput, never>>;
type ag_payin_logsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<ag_payin_logsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<ag_payin_logs, Prisma.ag_payin_logsCreateInput, TTransients>;
type ag_payin_logsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<ag_payin_logsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: ag_payin_logsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<ag_payin_logs, Prisma.ag_payin_logsCreateInput, TTransients>;
type ag_payin_logsTraitKeys<TOptions extends ag_payin_logsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface ag_payin_logsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "ag_payin_logs";
    build(inputData?: Partial<Prisma.ag_payin_logsCreateInput & TTransients>): PromiseLike<Prisma.ag_payin_logsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.ag_payin_logsCreateInput & TTransients>): PromiseLike<Prisma.ag_payin_logsCreateInput>;
    buildList(list: readonly Partial<Prisma.ag_payin_logsCreateInput & TTransients>[]): PromiseLike<Prisma.ag_payin_logsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.ag_payin_logsCreateInput & TTransients>): PromiseLike<Prisma.ag_payin_logsCreateInput[]>;
    pickForConnect(inputData: ag_payin_logs): Pick<ag_payin_logs, "id">;
    create(inputData?: Partial<Prisma.ag_payin_logsCreateInput & TTransients>): PromiseLike<ag_payin_logs>;
    createList(list: readonly Partial<Prisma.ag_payin_logsCreateInput & TTransients>[]): PromiseLike<ag_payin_logs[]>;
    createList(count: number, item?: Partial<Prisma.ag_payin_logsCreateInput & TTransients>): PromiseLike<ag_payin_logs[]>;
    createForConnect(inputData?: Partial<Prisma.ag_payin_logsCreateInput & TTransients>): PromiseLike<Pick<ag_payin_logs, "id">>;
}
export interface ag_payin_logsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends ag_payin_logsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): ag_payin_logsFactoryInterfaceWithoutTraits<TTransients>;
}
interface ag_payin_logsFactoryBuilder {
    <TOptions extends ag_payin_logsFactoryDefineOptions>(options: TOptions): ag_payin_logsFactoryInterface<{}, ag_payin_logsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends ag_payin_logsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends ag_payin_logsFactoryDefineOptions<TTransients>>(options: TOptions) => ag_payin_logsFactoryInterface<TTransients, ag_payin_logsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link ag_payin_logs} model.
 *
 * @param options
 * @returns factory {@link ag_payin_logsFactoryInterface}
 */
export declare const defineag_payin_logsFactory: ag_payin_logsFactoryBuilder;
type ag_payout_logsusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutAg_payout_logsInput["create"]>;
};
type ag_payout_logswithdrawsFactory = {
    _factoryFor: "withdraws";
    build: () => PromiseLike<Prisma.withdrawsCreateNestedOneWithoutAg_payout_logsInput["create"]>;
};
type ag_payout_logsFactoryDefineInput = {
    id?: string;
    msg?: string | null;
    status?: number;
    status_desc?: string | null;
    amount?: number;
    merchant_order_id?: string;
    ag_order_id?: string;
    pay_type?: number;
    create_time?: number;
    user_cert?: string | null;
    user_name?: string | null;
    validate_user_cert?: boolean | null;
    created_at?: Date;
    updated_at?: Date;
    users: ag_payout_logsusersFactory | Prisma.usersCreateNestedOneWithoutAg_payout_logsInput;
    withdraws: ag_payout_logswithdrawsFactory | Prisma.withdrawsCreateNestedOneWithoutAg_payout_logsInput;
};
type ag_payout_logsTransientFields = Record<string, unknown> & Partial<Record<keyof ag_payout_logsFactoryDefineInput, never>>;
type ag_payout_logsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<ag_payout_logsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<ag_payout_logs, Prisma.ag_payout_logsCreateInput, TTransients>;
type ag_payout_logsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<ag_payout_logsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: ag_payout_logsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<ag_payout_logs, Prisma.ag_payout_logsCreateInput, TTransients>;
type ag_payout_logsTraitKeys<TOptions extends ag_payout_logsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface ag_payout_logsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "ag_payout_logs";
    build(inputData?: Partial<Prisma.ag_payout_logsCreateInput & TTransients>): PromiseLike<Prisma.ag_payout_logsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.ag_payout_logsCreateInput & TTransients>): PromiseLike<Prisma.ag_payout_logsCreateInput>;
    buildList(list: readonly Partial<Prisma.ag_payout_logsCreateInput & TTransients>[]): PromiseLike<Prisma.ag_payout_logsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.ag_payout_logsCreateInput & TTransients>): PromiseLike<Prisma.ag_payout_logsCreateInput[]>;
    pickForConnect(inputData: ag_payout_logs): Pick<ag_payout_logs, "id">;
    create(inputData?: Partial<Prisma.ag_payout_logsCreateInput & TTransients>): PromiseLike<ag_payout_logs>;
    createList(list: readonly Partial<Prisma.ag_payout_logsCreateInput & TTransients>[]): PromiseLike<ag_payout_logs[]>;
    createList(count: number, item?: Partial<Prisma.ag_payout_logsCreateInput & TTransients>): PromiseLike<ag_payout_logs[]>;
    createForConnect(inputData?: Partial<Prisma.ag_payout_logsCreateInput & TTransients>): PromiseLike<Pick<ag_payout_logs, "id">>;
}
export interface ag_payout_logsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends ag_payout_logsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): ag_payout_logsFactoryInterfaceWithoutTraits<TTransients>;
}
interface ag_payout_logsFactoryBuilder {
    <TOptions extends ag_payout_logsFactoryDefineOptions>(options: TOptions): ag_payout_logsFactoryInterface<{}, ag_payout_logsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends ag_payout_logsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends ag_payout_logsFactoryDefineOptions<TTransients>>(options: TOptions) => ag_payout_logsFactoryInterface<TTransients, ag_payout_logsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link ag_payout_logs} model.
 *
 * @param options
 * @returns factory {@link ag_payout_logsFactoryInterface}
 */
export declare const defineag_payout_logsFactory: ag_payout_logsFactoryBuilder;
type auth_logsusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutAuth_logsInput["create"]>;
};
type auth_logsFactoryDefineInput = {
    id?: string;
    ip?: string | null;
    user_agent?: string;
    device?: string;
    os?: string;
    browser?: string;
    end_reason?: string | null;
    is_live?: boolean;
    country?: Prisma.NullableJsonNullValueInput | Prisma.InputJsonValue;
    created_at?: Date;
    updated_at?: Date;
    users: auth_logsusersFactory | Prisma.usersCreateNestedOneWithoutAuth_logsInput;
};
type auth_logsTransientFields = Record<string, unknown> & Partial<Record<keyof auth_logsFactoryDefineInput, never>>;
type auth_logsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<auth_logsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<auth_logs, Prisma.auth_logsCreateInput, TTransients>;
type auth_logsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<auth_logsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: auth_logsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<auth_logs, Prisma.auth_logsCreateInput, TTransients>;
type auth_logsTraitKeys<TOptions extends auth_logsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface auth_logsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "auth_logs";
    build(inputData?: Partial<Prisma.auth_logsCreateInput & TTransients>): PromiseLike<Prisma.auth_logsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.auth_logsCreateInput & TTransients>): PromiseLike<Prisma.auth_logsCreateInput>;
    buildList(list: readonly Partial<Prisma.auth_logsCreateInput & TTransients>[]): PromiseLike<Prisma.auth_logsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.auth_logsCreateInput & TTransients>): PromiseLike<Prisma.auth_logsCreateInput[]>;
    pickForConnect(inputData: auth_logs): Pick<auth_logs, "id">;
    create(inputData?: Partial<Prisma.auth_logsCreateInput & TTransients>): PromiseLike<auth_logs>;
    createList(list: readonly Partial<Prisma.auth_logsCreateInput & TTransients>[]): PromiseLike<auth_logs[]>;
    createList(count: number, item?: Partial<Prisma.auth_logsCreateInput & TTransients>): PromiseLike<auth_logs[]>;
    createForConnect(inputData?: Partial<Prisma.auth_logsCreateInput & TTransients>): PromiseLike<Pick<auth_logs, "id">>;
}
export interface auth_logsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends auth_logsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): auth_logsFactoryInterfaceWithoutTraits<TTransients>;
}
interface auth_logsFactoryBuilder {
    <TOptions extends auth_logsFactoryDefineOptions>(options: TOptions): auth_logsFactoryInterface<{}, auth_logsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends auth_logsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends auth_logsFactoryDefineOptions<TTransients>>(options: TOptions) => auth_logsFactoryInterface<TTransients, auth_logsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link auth_logs} model.
 *
 * @param options
 * @returns factory {@link auth_logsFactoryInterface}
 */
export declare const defineauth_logsFactory: auth_logsFactoryBuilder;
type balancescurrenciesFactory = {
    _factoryFor: "currencies";
    build: () => PromiseLike<Prisma.currenciesCreateNestedOneWithoutBalancesInput["create"]>;
};
type balancesusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutBalancesInput["create"]>;
};
type balancesFactoryDefineInput = {
    id?: string;
    amount?: number;
    pending?: number;
    bonus?: number;
    withdrawable?: number;
    turnover?: number;
    created_at?: Date;
    updated_at?: Date;
    currencies: balancescurrenciesFactory | Prisma.currenciesCreateNestedOneWithoutBalancesInput;
    users: balancesusersFactory | Prisma.usersCreateNestedOneWithoutBalancesInput;
    deposits?: Prisma.depositsCreateNestedManyWithoutBalancesInput;
};
type balancesTransientFields = Record<string, unknown> & Partial<Record<keyof balancesFactoryDefineInput, never>>;
type balancesFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<balancesFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<balances, Prisma.balancesCreateInput, TTransients>;
type balancesFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<balancesFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: balancesFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<balances, Prisma.balancesCreateInput, TTransients>;
type balancesTraitKeys<TOptions extends balancesFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface balancesFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "balances";
    build(inputData?: Partial<Prisma.balancesCreateInput & TTransients>): PromiseLike<Prisma.balancesCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.balancesCreateInput & TTransients>): PromiseLike<Prisma.balancesCreateInput>;
    buildList(list: readonly Partial<Prisma.balancesCreateInput & TTransients>[]): PromiseLike<Prisma.balancesCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.balancesCreateInput & TTransients>): PromiseLike<Prisma.balancesCreateInput[]>;
    pickForConnect(inputData: balances): Pick<balances, "id">;
    create(inputData?: Partial<Prisma.balancesCreateInput & TTransients>): PromiseLike<balances>;
    createList(list: readonly Partial<Prisma.balancesCreateInput & TTransients>[]): PromiseLike<balances[]>;
    createList(count: number, item?: Partial<Prisma.balancesCreateInput & TTransients>): PromiseLike<balances[]>;
    createForConnect(inputData?: Partial<Prisma.balancesCreateInput & TTransients>): PromiseLike<Pick<balances, "id">>;
}
export interface balancesFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends balancesFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): balancesFactoryInterfaceWithoutTraits<TTransients>;
}
interface balancesFactoryBuilder {
    <TOptions extends balancesFactoryDefineOptions>(options: TOptions): balancesFactoryInterface<{}, balancesTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends balancesTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends balancesFactoryDefineOptions<TTransients>>(options: TOptions) => balancesFactoryInterface<TTransients, balancesTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link balances} model.
 *
 * @param options
 * @returns factory {@link balancesFactoryInterface}
 */
export declare const definebalancesFactory: balancesFactoryBuilder;
type bannersFactoryDefineInput = {
    id?: string;
    image?: string;
    order?: number;
    status?: boolean;
    created_at?: Date;
    updated_at?: Date;
};
type bannersTransientFields = Record<string, unknown> & Partial<Record<keyof bannersFactoryDefineInput, never>>;
type bannersFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<bannersFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<banners, Prisma.bannersCreateInput, TTransients>;
type bannersFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData?: Resolver<bannersFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: TraitName]: bannersFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<banners, Prisma.bannersCreateInput, TTransients>;
type bannersTraitKeys<TOptions extends bannersFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface bannersFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "banners";
    build(inputData?: Partial<Prisma.bannersCreateInput & TTransients>): PromiseLike<Prisma.bannersCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.bannersCreateInput & TTransients>): PromiseLike<Prisma.bannersCreateInput>;
    buildList(list: readonly Partial<Prisma.bannersCreateInput & TTransients>[]): PromiseLike<Prisma.bannersCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.bannersCreateInput & TTransients>): PromiseLike<Prisma.bannersCreateInput[]>;
    pickForConnect(inputData: banners): Pick<banners, "id">;
    create(inputData?: Partial<Prisma.bannersCreateInput & TTransients>): PromiseLike<banners>;
    createList(list: readonly Partial<Prisma.bannersCreateInput & TTransients>[]): PromiseLike<banners[]>;
    createList(count: number, item?: Partial<Prisma.bannersCreateInput & TTransients>): PromiseLike<banners[]>;
    createForConnect(inputData?: Partial<Prisma.bannersCreateInput & TTransients>): PromiseLike<Pick<banners, "id">>;
}
export interface bannersFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends bannersFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): bannersFactoryInterfaceWithoutTraits<TTransients>;
}
interface bannersFactoryBuilder {
    <TOptions extends bannersFactoryDefineOptions>(options?: TOptions): bannersFactoryInterface<{}, bannersTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends bannersTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends bannersFactoryDefineOptions<TTransients>>(options?: TOptions) => bannersFactoryInterface<TTransients, bannersTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link banners} model.
 *
 * @param options
 * @returns factory {@link bannersFactoryInterface}
 */
export declare const definebannersFactory: bannersFactoryBuilder;
type bonusesFactoryDefineInput = {
    id?: string;
    name?: string;
    description?: string;
    option?: string;
    percent?: number;
    multiply?: number;
    bonus_cap?: number;
    min_bet?: number;
    max_bet?: number;
    slot?: boolean;
    casino?: boolean;
    status?: boolean;
    auto_calc?: boolean;
    expire_date?: Date;
    is_expired?: boolean;
    banner?: string;
    particular_data?: Prisma.NullableJsonNullValueInput | Prisma.InputJsonValue;
    created_at?: Date;
    updated_at?: Date;
    player_bonuses?: Prisma.player_bonusesCreateNestedManyWithoutBonusesInput;
};
type bonusesTransientFields = Record<string, unknown> & Partial<Record<keyof bonusesFactoryDefineInput, never>>;
type bonusesFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<bonusesFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<bonuses, Prisma.bonusesCreateInput, TTransients>;
type bonusesFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData?: Resolver<bonusesFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: TraitName]: bonusesFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<bonuses, Prisma.bonusesCreateInput, TTransients>;
type bonusesTraitKeys<TOptions extends bonusesFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface bonusesFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "bonuses";
    build(inputData?: Partial<Prisma.bonusesCreateInput & TTransients>): PromiseLike<Prisma.bonusesCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.bonusesCreateInput & TTransients>): PromiseLike<Prisma.bonusesCreateInput>;
    buildList(list: readonly Partial<Prisma.bonusesCreateInput & TTransients>[]): PromiseLike<Prisma.bonusesCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.bonusesCreateInput & TTransients>): PromiseLike<Prisma.bonusesCreateInput[]>;
    pickForConnect(inputData: bonuses): Pick<bonuses, "id">;
    create(inputData?: Partial<Prisma.bonusesCreateInput & TTransients>): PromiseLike<bonuses>;
    createList(list: readonly Partial<Prisma.bonusesCreateInput & TTransients>[]): PromiseLike<bonuses[]>;
    createList(count: number, item?: Partial<Prisma.bonusesCreateInput & TTransients>): PromiseLike<bonuses[]>;
    createForConnect(inputData?: Partial<Prisma.bonusesCreateInput & TTransients>): PromiseLike<Pick<bonuses, "id">>;
}
export interface bonusesFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends bonusesFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): bonusesFactoryInterfaceWithoutTraits<TTransients>;
}
interface bonusesFactoryBuilder {
    <TOptions extends bonusesFactoryDefineOptions>(options?: TOptions): bonusesFactoryInterface<{}, bonusesTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends bonusesTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends bonusesFactoryDefineOptions<TTransients>>(options?: TOptions) => bonusesFactoryInterface<TTransients, bonusesTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link bonuses} model.
 *
 * @param options
 * @returns factory {@link bonusesFactoryInterface}
 */
export declare const definebonusesFactory: bonusesFactoryBuilder;
type casino_logsusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutCasino_logsInput["create"]>;
};
type casino_logsFactoryDefineInput = {
    id?: string;
    product_code?: number;
    game_type?: string;
    game_code?: string | null;
    round_id?: string | null;
    channel_code?: string | null;
    action?: string | null;
    wager_code?: string | null;
    wager_status?: string | null;
    wager_type?: string | null;
    currency?: string | null;
    amount?: number;
    bet_amount?: number;
    valid_bet_amount?: number;
    prize_amount?: number;
    tip_amount?: number;
    settled_at?: number | null;
    created_at?: number | null;
    updated_at?: Date;
    payload?: Prisma.NullableJsonNullValueInput | Prisma.InputJsonValue;
    users: casino_logsusersFactory | Prisma.usersCreateNestedOneWithoutCasino_logsInput;
};
type casino_logsTransientFields = Record<string, unknown> & Partial<Record<keyof casino_logsFactoryDefineInput, never>>;
type casino_logsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<casino_logsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<casino_logs, Prisma.casino_logsCreateInput, TTransients>;
type casino_logsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<casino_logsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: casino_logsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<casino_logs, Prisma.casino_logsCreateInput, TTransients>;
type casino_logsTraitKeys<TOptions extends casino_logsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface casino_logsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "casino_logs";
    build(inputData?: Partial<Prisma.casino_logsCreateInput & TTransients>): PromiseLike<Prisma.casino_logsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.casino_logsCreateInput & TTransients>): PromiseLike<Prisma.casino_logsCreateInput>;
    buildList(list: readonly Partial<Prisma.casino_logsCreateInput & TTransients>[]): PromiseLike<Prisma.casino_logsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.casino_logsCreateInput & TTransients>): PromiseLike<Prisma.casino_logsCreateInput[]>;
    pickForConnect(inputData: casino_logs): Pick<casino_logs, "id">;
    create(inputData?: Partial<Prisma.casino_logsCreateInput & TTransients>): PromiseLike<casino_logs>;
    createList(list: readonly Partial<Prisma.casino_logsCreateInput & TTransients>[]): PromiseLike<casino_logs[]>;
    createList(count: number, item?: Partial<Prisma.casino_logsCreateInput & TTransients>): PromiseLike<casino_logs[]>;
    createForConnect(inputData?: Partial<Prisma.casino_logsCreateInput & TTransients>): PromiseLike<Pick<casino_logs, "id">>;
}
export interface casino_logsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends casino_logsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): casino_logsFactoryInterfaceWithoutTraits<TTransients>;
}
interface casino_logsFactoryBuilder {
    <TOptions extends casino_logsFactoryDefineOptions>(options: TOptions): casino_logsFactoryInterface<{}, casino_logsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends casino_logsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends casino_logsFactoryDefineOptions<TTransients>>(options: TOptions) => casino_logsFactoryInterface<TTransients, casino_logsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link casino_logs} model.
 *
 * @param options
 * @returns factory {@link casino_logsFactoryInterface}
 */
export declare const definecasino_logsFactory: casino_logsFactoryBuilder;
type currenciesFactoryDefineInput = {
    id?: string;
    code?: string;
    name?: string;
    symbol?: string | null;
    created_at?: Date;
    updated_at?: Date;
    balances?: Prisma.balancesCreateNestedManyWithoutCurrenciesInput;
    deposits?: Prisma.depositsCreateNestedManyWithoutCurrenciesInput;
    users?: Prisma.usersCreateNestedManyWithoutCurrenciesInput;
    withdraws?: Prisma.withdrawsCreateNestedManyWithoutCurrenciesInput;
};
type currenciesTransientFields = Record<string, unknown> & Partial<Record<keyof currenciesFactoryDefineInput, never>>;
type currenciesFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<currenciesFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<currencies, Prisma.currenciesCreateInput, TTransients>;
type currenciesFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData?: Resolver<currenciesFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: TraitName]: currenciesFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<currencies, Prisma.currenciesCreateInput, TTransients>;
type currenciesTraitKeys<TOptions extends currenciesFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface currenciesFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "currencies";
    build(inputData?: Partial<Prisma.currenciesCreateInput & TTransients>): PromiseLike<Prisma.currenciesCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.currenciesCreateInput & TTransients>): PromiseLike<Prisma.currenciesCreateInput>;
    buildList(list: readonly Partial<Prisma.currenciesCreateInput & TTransients>[]): PromiseLike<Prisma.currenciesCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.currenciesCreateInput & TTransients>): PromiseLike<Prisma.currenciesCreateInput[]>;
    pickForConnect(inputData: currencies): Pick<currencies, "id">;
    create(inputData?: Partial<Prisma.currenciesCreateInput & TTransients>): PromiseLike<currencies>;
    createList(list: readonly Partial<Prisma.currenciesCreateInput & TTransients>[]): PromiseLike<currencies[]>;
    createList(count: number, item?: Partial<Prisma.currenciesCreateInput & TTransients>): PromiseLike<currencies[]>;
    createForConnect(inputData?: Partial<Prisma.currenciesCreateInput & TTransients>): PromiseLike<Pick<currencies, "id">>;
}
export interface currenciesFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends currenciesFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): currenciesFactoryInterfaceWithoutTraits<TTransients>;
}
interface currenciesFactoryBuilder {
    <TOptions extends currenciesFactoryDefineOptions>(options?: TOptions): currenciesFactoryInterface<{}, currenciesTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends currenciesTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends currenciesFactoryDefineOptions<TTransients>>(options?: TOptions) => currenciesFactoryInterface<TTransients, currenciesTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link currencies} model.
 *
 * @param options
 * @returns factory {@link currenciesFactoryInterface}
 */
export declare const definecurrenciesFactory: currenciesFactoryBuilder;
type depositsbalancesFactory = {
    _factoryFor: "balances";
    build: () => PromiseLike<Prisma.balancesCreateNestedOneWithoutDepositsInput["create"]>;
};
type depositscurrenciesFactory = {
    _factoryFor: "currencies";
    build: () => PromiseLike<Prisma.currenciesCreateNestedOneWithoutDepositsInput["create"]>;
};
type depositsusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutDepositsInput["create"]>;
};
type depositsFactoryDefineInput = {
    id?: string;
    currency?: string;
    amount?: number;
    actually_amount?: number;
    status?: string;
    payin_type?: string;
    description?: string | null;
    gateway_order_id?: string | null;
    data?: Prisma.NullableJsonNullValueInput | Prisma.InputJsonValue;
    created_at?: Date;
    updated_at?: Date;
    ag_payin_logs?: Prisma.ag_payin_logsCreateNestedManyWithoutDepositsInput;
    balances?: depositsbalancesFactory | Prisma.balancesCreateNestedOneWithoutDepositsInput;
    currencies: depositscurrenciesFactory | Prisma.currenciesCreateNestedOneWithoutDepositsInput;
    users: depositsusersFactory | Prisma.usersCreateNestedOneWithoutDepositsInput;
    gs_pay_deposit_logs?: Prisma.gs_pay_deposit_logsCreateNestedManyWithoutDepositsInput;
    nowpay_deposit_logs?: Prisma.nowpay_deposit_logsCreateNestedManyWithoutDepositsInput;
};
type depositsTransientFields = Record<string, unknown> & Partial<Record<keyof depositsFactoryDefineInput, never>>;
type depositsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<depositsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<deposits, Prisma.depositsCreateInput, TTransients>;
type depositsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<depositsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: depositsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<deposits, Prisma.depositsCreateInput, TTransients>;
type depositsTraitKeys<TOptions extends depositsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface depositsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "deposits";
    build(inputData?: Partial<Prisma.depositsCreateInput & TTransients>): PromiseLike<Prisma.depositsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.depositsCreateInput & TTransients>): PromiseLike<Prisma.depositsCreateInput>;
    buildList(list: readonly Partial<Prisma.depositsCreateInput & TTransients>[]): PromiseLike<Prisma.depositsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.depositsCreateInput & TTransients>): PromiseLike<Prisma.depositsCreateInput[]>;
    pickForConnect(inputData: deposits): Pick<deposits, "id">;
    create(inputData?: Partial<Prisma.depositsCreateInput & TTransients>): PromiseLike<deposits>;
    createList(list: readonly Partial<Prisma.depositsCreateInput & TTransients>[]): PromiseLike<deposits[]>;
    createList(count: number, item?: Partial<Prisma.depositsCreateInput & TTransients>): PromiseLike<deposits[]>;
    createForConnect(inputData?: Partial<Prisma.depositsCreateInput & TTransients>): PromiseLike<Pick<deposits, "id">>;
}
export interface depositsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends depositsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): depositsFactoryInterfaceWithoutTraits<TTransients>;
}
interface depositsFactoryBuilder {
    <TOptions extends depositsFactoryDefineOptions>(options: TOptions): depositsFactoryInterface<{}, depositsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends depositsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends depositsFactoryDefineOptions<TTransients>>(options: TOptions) => depositsFactoryInterface<TTransients, depositsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link deposits} model.
 *
 * @param options
 * @returns factory {@link depositsFactoryInterface}
 */
export declare const definedepositsFactory: depositsFactoryBuilder;
type gamesFactoryDefineInput = {
    id?: string;
    game_code?: string;
    game_name?: string;
    game_type?: string;
    image_url?: string | null;
    own_img?: string | null;
    product_id?: number | null;
    product_code?: number | null;
    support_currency?: Prisma.gamesCreatesupport_currencyInput | Array<string>;
    status?: string | null;
    state?: boolean;
    recommend?: boolean;
    order?: number;
    created_at?: Date;
    updated_at?: Date;
};
type gamesTransientFields = Record<string, unknown> & Partial<Record<keyof gamesFactoryDefineInput, never>>;
type gamesFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<gamesFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<games, Prisma.gamesCreateInput, TTransients>;
type gamesFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData?: Resolver<gamesFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: TraitName]: gamesFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<games, Prisma.gamesCreateInput, TTransients>;
type gamesTraitKeys<TOptions extends gamesFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface gamesFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "games";
    build(inputData?: Partial<Prisma.gamesCreateInput & TTransients>): PromiseLike<Prisma.gamesCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.gamesCreateInput & TTransients>): PromiseLike<Prisma.gamesCreateInput>;
    buildList(list: readonly Partial<Prisma.gamesCreateInput & TTransients>[]): PromiseLike<Prisma.gamesCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.gamesCreateInput & TTransients>): PromiseLike<Prisma.gamesCreateInput[]>;
    pickForConnect(inputData: games): Pick<games, "id">;
    create(inputData?: Partial<Prisma.gamesCreateInput & TTransients>): PromiseLike<games>;
    createList(list: readonly Partial<Prisma.gamesCreateInput & TTransients>[]): PromiseLike<games[]>;
    createList(count: number, item?: Partial<Prisma.gamesCreateInput & TTransients>): PromiseLike<games[]>;
    createForConnect(inputData?: Partial<Prisma.gamesCreateInput & TTransients>): PromiseLike<Pick<games, "id">>;
}
export interface gamesFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends gamesFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): gamesFactoryInterfaceWithoutTraits<TTransients>;
}
interface gamesFactoryBuilder {
    <TOptions extends gamesFactoryDefineOptions>(options?: TOptions): gamesFactoryInterface<{}, gamesTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends gamesTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends gamesFactoryDefineOptions<TTransients>>(options?: TOptions) => gamesFactoryInterface<TTransients, gamesTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link games} model.
 *
 * @param options
 * @returns factory {@link gamesFactoryInterface}
 */
export declare const definegamesFactory: gamesFactoryBuilder;
type gs_pay_deposit_logsdepositsFactory = {
    _factoryFor: "deposits";
    build: () => PromiseLike<Prisma.depositsCreateNestedOneWithoutGs_pay_deposit_logsInput["create"]>;
};
type gs_pay_deposit_logsusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutGs_pay_deposit_logsInput["create"]>;
};
type gs_pay_deposit_logsFactoryDefineInput = {
    id?: string;
    merchant_ref?: string;
    system_ref?: string;
    amount?: number;
    fee?: number;
    pay_amount?: number;
    status?: number;
    success_time?: string | null;
    payurl?: string | null;
    extend_params?: string | null;
    product?: string;
    product_ref?: string | null;
    fiat_currency?: string | null;
    extra?: Prisma.NullableJsonNullValueInput | Prisma.InputJsonValue;
    created_at?: Date;
    updated_at?: Date;
    deposits: gs_pay_deposit_logsdepositsFactory | Prisma.depositsCreateNestedOneWithoutGs_pay_deposit_logsInput;
    users: gs_pay_deposit_logsusersFactory | Prisma.usersCreateNestedOneWithoutGs_pay_deposit_logsInput;
};
type gs_pay_deposit_logsTransientFields = Record<string, unknown> & Partial<Record<keyof gs_pay_deposit_logsFactoryDefineInput, never>>;
type gs_pay_deposit_logsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<gs_pay_deposit_logsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<gs_pay_deposit_logs, Prisma.gs_pay_deposit_logsCreateInput, TTransients>;
type gs_pay_deposit_logsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<gs_pay_deposit_logsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: gs_pay_deposit_logsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<gs_pay_deposit_logs, Prisma.gs_pay_deposit_logsCreateInput, TTransients>;
type gs_pay_deposit_logsTraitKeys<TOptions extends gs_pay_deposit_logsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface gs_pay_deposit_logsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "gs_pay_deposit_logs";
    build(inputData?: Partial<Prisma.gs_pay_deposit_logsCreateInput & TTransients>): PromiseLike<Prisma.gs_pay_deposit_logsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.gs_pay_deposit_logsCreateInput & TTransients>): PromiseLike<Prisma.gs_pay_deposit_logsCreateInput>;
    buildList(list: readonly Partial<Prisma.gs_pay_deposit_logsCreateInput & TTransients>[]): PromiseLike<Prisma.gs_pay_deposit_logsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.gs_pay_deposit_logsCreateInput & TTransients>): PromiseLike<Prisma.gs_pay_deposit_logsCreateInput[]>;
    pickForConnect(inputData: gs_pay_deposit_logs): Pick<gs_pay_deposit_logs, "id">;
    create(inputData?: Partial<Prisma.gs_pay_deposit_logsCreateInput & TTransients>): PromiseLike<gs_pay_deposit_logs>;
    createList(list: readonly Partial<Prisma.gs_pay_deposit_logsCreateInput & TTransients>[]): PromiseLike<gs_pay_deposit_logs[]>;
    createList(count: number, item?: Partial<Prisma.gs_pay_deposit_logsCreateInput & TTransients>): PromiseLike<gs_pay_deposit_logs[]>;
    createForConnect(inputData?: Partial<Prisma.gs_pay_deposit_logsCreateInput & TTransients>): PromiseLike<Pick<gs_pay_deposit_logs, "id">>;
}
export interface gs_pay_deposit_logsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends gs_pay_deposit_logsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): gs_pay_deposit_logsFactoryInterfaceWithoutTraits<TTransients>;
}
interface gs_pay_deposit_logsFactoryBuilder {
    <TOptions extends gs_pay_deposit_logsFactoryDefineOptions>(options: TOptions): gs_pay_deposit_logsFactoryInterface<{}, gs_pay_deposit_logsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends gs_pay_deposit_logsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends gs_pay_deposit_logsFactoryDefineOptions<TTransients>>(options: TOptions) => gs_pay_deposit_logsFactoryInterface<TTransients, gs_pay_deposit_logsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link gs_pay_deposit_logs} model.
 *
 * @param options
 * @returns factory {@link gs_pay_deposit_logsFactoryInterface}
 */
export declare const definegs_pay_deposit_logsFactory: gs_pay_deposit_logsFactoryBuilder;
type gs_pay_withdraw_logsusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutGs_pay_withdraw_logsInput["create"]>;
};
type gs_pay_withdraw_logsFactoryDefineInput = {
    id?: string;
    merchant_ref?: string;
    system_ref?: string;
    amount?: number;
    fee?: number;
    pay_amount?: number;
    status?: number;
    success_time?: string | null;
    extend_params?: string | null;
    product?: string;
    product_ref?: string | null;
    created_at?: Date;
    updated_at?: Date;
    users: gs_pay_withdraw_logsusersFactory | Prisma.usersCreateNestedOneWithoutGs_pay_withdraw_logsInput;
};
type gs_pay_withdraw_logsTransientFields = Record<string, unknown> & Partial<Record<keyof gs_pay_withdraw_logsFactoryDefineInput, never>>;
type gs_pay_withdraw_logsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<gs_pay_withdraw_logsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<gs_pay_withdraw_logs, Prisma.gs_pay_withdraw_logsCreateInput, TTransients>;
type gs_pay_withdraw_logsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<gs_pay_withdraw_logsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: gs_pay_withdraw_logsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<gs_pay_withdraw_logs, Prisma.gs_pay_withdraw_logsCreateInput, TTransients>;
type gs_pay_withdraw_logsTraitKeys<TOptions extends gs_pay_withdraw_logsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface gs_pay_withdraw_logsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "gs_pay_withdraw_logs";
    build(inputData?: Partial<Prisma.gs_pay_withdraw_logsCreateInput & TTransients>): PromiseLike<Prisma.gs_pay_withdraw_logsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.gs_pay_withdraw_logsCreateInput & TTransients>): PromiseLike<Prisma.gs_pay_withdraw_logsCreateInput>;
    buildList(list: readonly Partial<Prisma.gs_pay_withdraw_logsCreateInput & TTransients>[]): PromiseLike<Prisma.gs_pay_withdraw_logsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.gs_pay_withdraw_logsCreateInput & TTransients>): PromiseLike<Prisma.gs_pay_withdraw_logsCreateInput[]>;
    pickForConnect(inputData: gs_pay_withdraw_logs): Pick<gs_pay_withdraw_logs, "id">;
    create(inputData?: Partial<Prisma.gs_pay_withdraw_logsCreateInput & TTransients>): PromiseLike<gs_pay_withdraw_logs>;
    createList(list: readonly Partial<Prisma.gs_pay_withdraw_logsCreateInput & TTransients>[]): PromiseLike<gs_pay_withdraw_logs[]>;
    createList(count: number, item?: Partial<Prisma.gs_pay_withdraw_logsCreateInput & TTransients>): PromiseLike<gs_pay_withdraw_logs[]>;
    createForConnect(inputData?: Partial<Prisma.gs_pay_withdraw_logsCreateInput & TTransients>): PromiseLike<Pick<gs_pay_withdraw_logs, "id">>;
}
export interface gs_pay_withdraw_logsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends gs_pay_withdraw_logsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): gs_pay_withdraw_logsFactoryInterfaceWithoutTraits<TTransients>;
}
interface gs_pay_withdraw_logsFactoryBuilder {
    <TOptions extends gs_pay_withdraw_logsFactoryDefineOptions>(options: TOptions): gs_pay_withdraw_logsFactoryInterface<{}, gs_pay_withdraw_logsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends gs_pay_withdraw_logsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends gs_pay_withdraw_logsFactoryDefineOptions<TTransients>>(options: TOptions) => gs_pay_withdraw_logsFactoryInterface<TTransients, gs_pay_withdraw_logsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link gs_pay_withdraw_logs} model.
 *
 * @param options
 * @returns factory {@link gs_pay_withdraw_logsFactoryInterface}
 */
export declare const definegs_pay_withdraw_logsFactory: gs_pay_withdraw_logsFactoryBuilder;
type helpsFactoryDefineInput = {
    id?: string;
    slug?: string;
    title?: string;
    lang?: string;
    content?: string;
    status?: boolean;
    created_at?: Date;
    updated_at?: Date;
};
type helpsTransientFields = Record<string, unknown> & Partial<Record<keyof helpsFactoryDefineInput, never>>;
type helpsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<helpsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<helps, Prisma.helpsCreateInput, TTransients>;
type helpsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData?: Resolver<helpsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: TraitName]: helpsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<helps, Prisma.helpsCreateInput, TTransients>;
type helpsTraitKeys<TOptions extends helpsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface helpsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "helps";
    build(inputData?: Partial<Prisma.helpsCreateInput & TTransients>): PromiseLike<Prisma.helpsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.helpsCreateInput & TTransients>): PromiseLike<Prisma.helpsCreateInput>;
    buildList(list: readonly Partial<Prisma.helpsCreateInput & TTransients>[]): PromiseLike<Prisma.helpsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.helpsCreateInput & TTransients>): PromiseLike<Prisma.helpsCreateInput[]>;
    pickForConnect(inputData: helps): Pick<helps, "id">;
    create(inputData?: Partial<Prisma.helpsCreateInput & TTransients>): PromiseLike<helps>;
    createList(list: readonly Partial<Prisma.helpsCreateInput & TTransients>[]): PromiseLike<helps[]>;
    createList(count: number, item?: Partial<Prisma.helpsCreateInput & TTransients>): PromiseLike<helps[]>;
    createForConnect(inputData?: Partial<Prisma.helpsCreateInput & TTransients>): PromiseLike<Pick<helps, "id">>;
}
export interface helpsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends helpsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): helpsFactoryInterfaceWithoutTraits<TTransients>;
}
interface helpsFactoryBuilder {
    <TOptions extends helpsFactoryDefineOptions>(options?: TOptions): helpsFactoryInterface<{}, helpsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends helpsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends helpsFactoryDefineOptions<TTransients>>(options?: TOptions) => helpsFactoryInterface<TTransients, helpsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link helps} model.
 *
 * @param options
 * @returns factory {@link helpsFactoryInterface}
 */
export declare const definehelpsFactory: helpsFactoryBuilder;
type kycsusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutKycsInput["create"]>;
};
type kycsFactoryDefineInput = {
    id?: string;
    front_img?: string;
    back_img?: string | null;
    type?: string | null;
    status?: string;
    reason?: string | null;
    country?: Prisma.NullableJsonNullValueInput | Prisma.InputJsonValue;
    action_date?: Date | null;
    created_at?: Date;
    updated_at?: Date;
    users: kycsusersFactory | Prisma.usersCreateNestedOneWithoutKycsInput;
};
type kycsTransientFields = Record<string, unknown> & Partial<Record<keyof kycsFactoryDefineInput, never>>;
type kycsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<kycsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<kycs, Prisma.kycsCreateInput, TTransients>;
type kycsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<kycsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: kycsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<kycs, Prisma.kycsCreateInput, TTransients>;
type kycsTraitKeys<TOptions extends kycsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface kycsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "kycs";
    build(inputData?: Partial<Prisma.kycsCreateInput & TTransients>): PromiseLike<Prisma.kycsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.kycsCreateInput & TTransients>): PromiseLike<Prisma.kycsCreateInput>;
    buildList(list: readonly Partial<Prisma.kycsCreateInput & TTransients>[]): PromiseLike<Prisma.kycsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.kycsCreateInput & TTransients>): PromiseLike<Prisma.kycsCreateInput[]>;
    pickForConnect(inputData: kycs): Pick<kycs, "id">;
    create(inputData?: Partial<Prisma.kycsCreateInput & TTransients>): PromiseLike<kycs>;
    createList(list: readonly Partial<Prisma.kycsCreateInput & TTransients>[]): PromiseLike<kycs[]>;
    createList(count: number, item?: Partial<Prisma.kycsCreateInput & TTransients>): PromiseLike<kycs[]>;
    createForConnect(inputData?: Partial<Prisma.kycsCreateInput & TTransients>): PromiseLike<Pick<kycs, "id">>;
}
export interface kycsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends kycsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): kycsFactoryInterfaceWithoutTraits<TTransients>;
}
interface kycsFactoryBuilder {
    <TOptions extends kycsFactoryDefineOptions>(options: TOptions): kycsFactoryInterface<{}, kycsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends kycsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends kycsFactoryDefineOptions<TTransients>>(options: TOptions) => kycsFactoryInterface<TTransients, kycsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link kycs} model.
 *
 * @param options
 * @returns factory {@link kycsFactoryInterface}
 */
export declare const definekycsFactory: kycsFactoryBuilder;
type notificationsFactoryDefineInput = {
    id?: string;
    title?: string;
    content?: string;
    banner?: string | null;
    link?: string | null;
    category?: string;
    status?: boolean;
    viewers?: Prisma.notificationsCreateviewersInput | Array<string>;
    deleted?: Prisma.notificationsCreatedeletedInput | Array<string>;
    created_at?: Date;
    updated_at?: Date;
};
type notificationsTransientFields = Record<string, unknown> & Partial<Record<keyof notificationsFactoryDefineInput, never>>;
type notificationsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<notificationsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<notifications, Prisma.notificationsCreateInput, TTransients>;
type notificationsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData?: Resolver<notificationsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: TraitName]: notificationsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<notifications, Prisma.notificationsCreateInput, TTransients>;
type notificationsTraitKeys<TOptions extends notificationsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface notificationsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "notifications";
    build(inputData?: Partial<Prisma.notificationsCreateInput & TTransients>): PromiseLike<Prisma.notificationsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.notificationsCreateInput & TTransients>): PromiseLike<Prisma.notificationsCreateInput>;
    buildList(list: readonly Partial<Prisma.notificationsCreateInput & TTransients>[]): PromiseLike<Prisma.notificationsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.notificationsCreateInput & TTransients>): PromiseLike<Prisma.notificationsCreateInput[]>;
    pickForConnect(inputData: notifications): Pick<notifications, "id">;
    create(inputData?: Partial<Prisma.notificationsCreateInput & TTransients>): PromiseLike<notifications>;
    createList(list: readonly Partial<Prisma.notificationsCreateInput & TTransients>[]): PromiseLike<notifications[]>;
    createList(count: number, item?: Partial<Prisma.notificationsCreateInput & TTransients>): PromiseLike<notifications[]>;
    createForConnect(inputData?: Partial<Prisma.notificationsCreateInput & TTransients>): PromiseLike<Pick<notifications, "id">>;
}
export interface notificationsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends notificationsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): notificationsFactoryInterfaceWithoutTraits<TTransients>;
}
interface notificationsFactoryBuilder {
    <TOptions extends notificationsFactoryDefineOptions>(options?: TOptions): notificationsFactoryInterface<{}, notificationsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends notificationsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends notificationsFactoryDefineOptions<TTransients>>(options?: TOptions) => notificationsFactoryInterface<TTransients, notificationsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link notifications} model.
 *
 * @param options
 * @returns factory {@link notificationsFactoryInterface}
 */
export declare const definenotificationsFactory: notificationsFactoryBuilder;
type nowpay_currenciesFactoryDefineInput = {
    id?: number;
    code?: string;
    name?: string;
    enable?: boolean;
    common?: boolean;
    wallet_regex?: string;
    priority?: number;
    extra_id_exists?: boolean;
    extra_id_regex?: string | null;
    logo_url?: string;
    track?: boolean;
    cg_id?: string;
    is_maxlimit?: boolean;
    with_code?: boolean;
    with_name?: boolean;
    with_cgId?: boolean;
    status?: boolean;
    rate_code?: string | null;
    network?: string | null;
    usd?: number;
    created_at?: Date;
    updated_at?: Date;
};
type nowpay_currenciesTransientFields = Record<string, unknown> & Partial<Record<keyof nowpay_currenciesFactoryDefineInput, never>>;
type nowpay_currenciesFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<nowpay_currenciesFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<nowpay_currencies, Prisma.nowpay_currenciesCreateInput, TTransients>;
type nowpay_currenciesFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData?: Resolver<nowpay_currenciesFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: TraitName]: nowpay_currenciesFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<nowpay_currencies, Prisma.nowpay_currenciesCreateInput, TTransients>;
type nowpay_currenciesTraitKeys<TOptions extends nowpay_currenciesFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface nowpay_currenciesFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "nowpay_currencies";
    build(inputData?: Partial<Prisma.nowpay_currenciesCreateInput & TTransients>): PromiseLike<Prisma.nowpay_currenciesCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.nowpay_currenciesCreateInput & TTransients>): PromiseLike<Prisma.nowpay_currenciesCreateInput>;
    buildList(list: readonly Partial<Prisma.nowpay_currenciesCreateInput & TTransients>[]): PromiseLike<Prisma.nowpay_currenciesCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.nowpay_currenciesCreateInput & TTransients>): PromiseLike<Prisma.nowpay_currenciesCreateInput[]>;
    pickForConnect(inputData: nowpay_currencies): Pick<nowpay_currencies, "id">;
    create(inputData?: Partial<Prisma.nowpay_currenciesCreateInput & TTransients>): PromiseLike<nowpay_currencies>;
    createList(list: readonly Partial<Prisma.nowpay_currenciesCreateInput & TTransients>[]): PromiseLike<nowpay_currencies[]>;
    createList(count: number, item?: Partial<Prisma.nowpay_currenciesCreateInput & TTransients>): PromiseLike<nowpay_currencies[]>;
    createForConnect(inputData?: Partial<Prisma.nowpay_currenciesCreateInput & TTransients>): PromiseLike<Pick<nowpay_currencies, "id">>;
}
export interface nowpay_currenciesFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends nowpay_currenciesFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): nowpay_currenciesFactoryInterfaceWithoutTraits<TTransients>;
}
interface nowpay_currenciesFactoryBuilder {
    <TOptions extends nowpay_currenciesFactoryDefineOptions>(options?: TOptions): nowpay_currenciesFactoryInterface<{}, nowpay_currenciesTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends nowpay_currenciesTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends nowpay_currenciesFactoryDefineOptions<TTransients>>(options?: TOptions) => nowpay_currenciesFactoryInterface<TTransients, nowpay_currenciesTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link nowpay_currencies} model.
 *
 * @param options
 * @returns factory {@link nowpay_currenciesFactoryInterface}
 */
export declare const definenowpay_currenciesFactory: nowpay_currenciesFactoryBuilder;
type nowpay_deposit_logsdepositsFactory = {
    _factoryFor: "deposits";
    build: () => PromiseLike<Prisma.depositsCreateNestedOneWithoutNowpay_deposit_logsInput["create"]>;
};
type nowpay_deposit_logsusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutNowpay_deposit_logsInput["create"]>;
};
type nowpay_deposit_logsFactoryDefineInput = {
    id?: string;
    payment_id?: string;
    payment_status?: string;
    pay_address?: string;
    price_amount?: number;
    price_currency?: string;
    pay_amount?: number;
    amount_received?: number;
    pay_currency?: string;
    order_id?: string;
    order_description?: string;
    purchase_id?: string;
    payin_extra_id?: string | null;
    ipn_callback_url?: string;
    customer_email?: string | null;
    smart_contract?: string | null;
    network?: string | null;
    network_precision?: string | null;
    time_limit?: string | null;
    expiration_estimate_date?: string;
    valid_until?: string;
    burning_percent?: string | null;
    is_fixed_rate?: boolean;
    is_fee_paid_by_user?: boolean;
    type?: string;
    product?: string;
    origin_ip?: string;
    created_at?: Date;
    updated_at?: Date;
    deposits: nowpay_deposit_logsdepositsFactory | Prisma.depositsCreateNestedOneWithoutNowpay_deposit_logsInput;
    users: nowpay_deposit_logsusersFactory | Prisma.usersCreateNestedOneWithoutNowpay_deposit_logsInput;
};
type nowpay_deposit_logsTransientFields = Record<string, unknown> & Partial<Record<keyof nowpay_deposit_logsFactoryDefineInput, never>>;
type nowpay_deposit_logsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<nowpay_deposit_logsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<nowpay_deposit_logs, Prisma.nowpay_deposit_logsCreateInput, TTransients>;
type nowpay_deposit_logsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<nowpay_deposit_logsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: nowpay_deposit_logsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<nowpay_deposit_logs, Prisma.nowpay_deposit_logsCreateInput, TTransients>;
type nowpay_deposit_logsTraitKeys<TOptions extends nowpay_deposit_logsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface nowpay_deposit_logsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "nowpay_deposit_logs";
    build(inputData?: Partial<Prisma.nowpay_deposit_logsCreateInput & TTransients>): PromiseLike<Prisma.nowpay_deposit_logsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.nowpay_deposit_logsCreateInput & TTransients>): PromiseLike<Prisma.nowpay_deposit_logsCreateInput>;
    buildList(list: readonly Partial<Prisma.nowpay_deposit_logsCreateInput & TTransients>[]): PromiseLike<Prisma.nowpay_deposit_logsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.nowpay_deposit_logsCreateInput & TTransients>): PromiseLike<Prisma.nowpay_deposit_logsCreateInput[]>;
    pickForConnect(inputData: nowpay_deposit_logs): Pick<nowpay_deposit_logs, "id">;
    create(inputData?: Partial<Prisma.nowpay_deposit_logsCreateInput & TTransients>): PromiseLike<nowpay_deposit_logs>;
    createList(list: readonly Partial<Prisma.nowpay_deposit_logsCreateInput & TTransients>[]): PromiseLike<nowpay_deposit_logs[]>;
    createList(count: number, item?: Partial<Prisma.nowpay_deposit_logsCreateInput & TTransients>): PromiseLike<nowpay_deposit_logs[]>;
    createForConnect(inputData?: Partial<Prisma.nowpay_deposit_logsCreateInput & TTransients>): PromiseLike<Pick<nowpay_deposit_logs, "id">>;
}
export interface nowpay_deposit_logsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends nowpay_deposit_logsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): nowpay_deposit_logsFactoryInterfaceWithoutTraits<TTransients>;
}
interface nowpay_deposit_logsFactoryBuilder {
    <TOptions extends nowpay_deposit_logsFactoryDefineOptions>(options: TOptions): nowpay_deposit_logsFactoryInterface<{}, nowpay_deposit_logsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends nowpay_deposit_logsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends nowpay_deposit_logsFactoryDefineOptions<TTransients>>(options: TOptions) => nowpay_deposit_logsFactoryInterface<TTransients, nowpay_deposit_logsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link nowpay_deposit_logs} model.
 *
 * @param options
 * @returns factory {@link nowpay_deposit_logsFactoryInterface}
 */
export declare const definenowpay_deposit_logsFactory: nowpay_deposit_logsFactoryBuilder;
type otpsusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutOtpsInput["create"]>;
};
type otpsFactoryDefineInput = {
    id?: string;
    code?: string;
    type?: string;
    data?: string;
    is_expired?: boolean;
    expire_time?: Date;
    created_at?: Date;
    updated_at?: Date;
    users?: otpsusersFactory | Prisma.usersCreateNestedOneWithoutOtpsInput;
};
type otpsTransientFields = Record<string, unknown> & Partial<Record<keyof otpsFactoryDefineInput, never>>;
type otpsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<otpsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<otps, Prisma.otpsCreateInput, TTransients>;
type otpsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData?: Resolver<otpsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: TraitName]: otpsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<otps, Prisma.otpsCreateInput, TTransients>;
type otpsTraitKeys<TOptions extends otpsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface otpsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "otps";
    build(inputData?: Partial<Prisma.otpsCreateInput & TTransients>): PromiseLike<Prisma.otpsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.otpsCreateInput & TTransients>): PromiseLike<Prisma.otpsCreateInput>;
    buildList(list: readonly Partial<Prisma.otpsCreateInput & TTransients>[]): PromiseLike<Prisma.otpsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.otpsCreateInput & TTransients>): PromiseLike<Prisma.otpsCreateInput[]>;
    pickForConnect(inputData: otps): Pick<otps, "id">;
    create(inputData?: Partial<Prisma.otpsCreateInput & TTransients>): PromiseLike<otps>;
    createList(list: readonly Partial<Prisma.otpsCreateInput & TTransients>[]): PromiseLike<otps[]>;
    createList(count: number, item?: Partial<Prisma.otpsCreateInput & TTransients>): PromiseLike<otps[]>;
    createForConnect(inputData?: Partial<Prisma.otpsCreateInput & TTransients>): PromiseLike<Pick<otps, "id">>;
}
export interface otpsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends otpsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): otpsFactoryInterfaceWithoutTraits<TTransients>;
}
interface otpsFactoryBuilder {
    <TOptions extends otpsFactoryDefineOptions>(options?: TOptions): otpsFactoryInterface<{}, otpsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends otpsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends otpsFactoryDefineOptions<TTransients>>(options?: TOptions) => otpsFactoryInterface<TTransients, otpsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link otps} model.
 *
 * @param options
 * @returns factory {@link otpsFactoryInterface}
 */
export declare const defineotpsFactory: otpsFactoryBuilder;
type password_logsusers_password_logs_actor_idTousersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutPassword_logs_password_logs_actor_idTousersInput["create"]>;
};
type password_logsusers_password_logs_user_idTousersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutPassword_logs_password_logs_user_idTousersInput["create"]>;
};
type password_logsFactoryDefineInput = {
    id?: string;
    ip?: string | null;
    user_agent?: string;
    device?: string;
    os?: string;
    browser?: string;
    country?: Prisma.NullableJsonNullValueInput | Prisma.InputJsonValue;
    created_at?: Date;
    updated_at?: Date;
    users_password_logs_actor_idTousers: password_logsusers_password_logs_actor_idTousersFactory | Prisma.usersCreateNestedOneWithoutPassword_logs_password_logs_actor_idTousersInput;
    users_password_logs_user_idTousers: password_logsusers_password_logs_user_idTousersFactory | Prisma.usersCreateNestedOneWithoutPassword_logs_password_logs_user_idTousersInput;
};
type password_logsTransientFields = Record<string, unknown> & Partial<Record<keyof password_logsFactoryDefineInput, never>>;
type password_logsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<password_logsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<password_logs, Prisma.password_logsCreateInput, TTransients>;
type password_logsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<password_logsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: password_logsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<password_logs, Prisma.password_logsCreateInput, TTransients>;
type password_logsTraitKeys<TOptions extends password_logsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface password_logsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "password_logs";
    build(inputData?: Partial<Prisma.password_logsCreateInput & TTransients>): PromiseLike<Prisma.password_logsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.password_logsCreateInput & TTransients>): PromiseLike<Prisma.password_logsCreateInput>;
    buildList(list: readonly Partial<Prisma.password_logsCreateInput & TTransients>[]): PromiseLike<Prisma.password_logsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.password_logsCreateInput & TTransients>): PromiseLike<Prisma.password_logsCreateInput[]>;
    pickForConnect(inputData: password_logs): Pick<password_logs, "id">;
    create(inputData?: Partial<Prisma.password_logsCreateInput & TTransients>): PromiseLike<password_logs>;
    createList(list: readonly Partial<Prisma.password_logsCreateInput & TTransients>[]): PromiseLike<password_logs[]>;
    createList(count: number, item?: Partial<Prisma.password_logsCreateInput & TTransients>): PromiseLike<password_logs[]>;
    createForConnect(inputData?: Partial<Prisma.password_logsCreateInput & TTransients>): PromiseLike<Pick<password_logs, "id">>;
}
export interface password_logsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends password_logsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): password_logsFactoryInterfaceWithoutTraits<TTransients>;
}
interface password_logsFactoryBuilder {
    <TOptions extends password_logsFactoryDefineOptions>(options: TOptions): password_logsFactoryInterface<{}, password_logsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends password_logsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends password_logsFactoryDefineOptions<TTransients>>(options: TOptions) => password_logsFactoryInterface<TTransients, password_logsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link password_logs} model.
 *
 * @param options
 * @returns factory {@link password_logsFactoryInterface}
 */
export declare const definepassword_logsFactory: password_logsFactoryBuilder;
type player_bonusesbonusesFactory = {
    _factoryFor: "bonuses";
    build: () => PromiseLike<Prisma.bonusesCreateNestedOneWithoutPlayer_bonusesInput["create"]>;
};
type player_bonusesusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutPlayer_bonusesInput["create"]>;
};
type player_bonusesFactoryDefineInput = {
    id?: string;
    amount?: number;
    process_amount?: number;
    goal_amount?: number;
    bets_ids?: Prisma.JsonNullValueInput | Prisma.InputJsonValue;
    status?: string;
    created_at?: Date;
    updated_at?: Date;
    bonuses: player_bonusesbonusesFactory | Prisma.bonusesCreateNestedOneWithoutPlayer_bonusesInput;
    users: player_bonusesusersFactory | Prisma.usersCreateNestedOneWithoutPlayer_bonusesInput;
};
type player_bonusesTransientFields = Record<string, unknown> & Partial<Record<keyof player_bonusesFactoryDefineInput, never>>;
type player_bonusesFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<player_bonusesFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<player_bonuses, Prisma.player_bonusesCreateInput, TTransients>;
type player_bonusesFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<player_bonusesFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: player_bonusesFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<player_bonuses, Prisma.player_bonusesCreateInput, TTransients>;
type player_bonusesTraitKeys<TOptions extends player_bonusesFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface player_bonusesFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "player_bonuses";
    build(inputData?: Partial<Prisma.player_bonusesCreateInput & TTransients>): PromiseLike<Prisma.player_bonusesCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.player_bonusesCreateInput & TTransients>): PromiseLike<Prisma.player_bonusesCreateInput>;
    buildList(list: readonly Partial<Prisma.player_bonusesCreateInput & TTransients>[]): PromiseLike<Prisma.player_bonusesCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.player_bonusesCreateInput & TTransients>): PromiseLike<Prisma.player_bonusesCreateInput[]>;
    pickForConnect(inputData: player_bonuses): Pick<player_bonuses, "id">;
    create(inputData?: Partial<Prisma.player_bonusesCreateInput & TTransients>): PromiseLike<player_bonuses>;
    createList(list: readonly Partial<Prisma.player_bonusesCreateInput & TTransients>[]): PromiseLike<player_bonuses[]>;
    createList(count: number, item?: Partial<Prisma.player_bonusesCreateInput & TTransients>): PromiseLike<player_bonuses[]>;
    createForConnect(inputData?: Partial<Prisma.player_bonusesCreateInput & TTransients>): PromiseLike<Pick<player_bonuses, "id">>;
}
export interface player_bonusesFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends player_bonusesFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): player_bonusesFactoryInterfaceWithoutTraits<TTransients>;
}
interface player_bonusesFactoryBuilder {
    <TOptions extends player_bonusesFactoryDefineOptions>(options: TOptions): player_bonusesFactoryInterface<{}, player_bonusesTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends player_bonusesTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends player_bonusesFactoryDefineOptions<TTransients>>(options: TOptions) => player_bonusesFactoryInterface<TTransients, player_bonusesTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link player_bonuses} model.
 *
 * @param options
 * @returns factory {@link player_bonusesFactoryInterface}
 */
export declare const defineplayer_bonusesFactory: player_bonusesFactoryBuilder;
type preferencesusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutPreferencesInput["create"]>;
};
type preferencesFactoryDefineInput = {
    id?: string;
    language?: string;
    theme?: string;
    hide_username?: boolean;
    max_bet_alert?: boolean;
    deposit_email_notify?: boolean;
    withdraw_email_notify?: boolean;
    marketing_email_notify?: boolean;
    created_at?: Date;
    updated_at?: Date;
    users: preferencesusersFactory | Prisma.usersCreateNestedOneWithoutPreferencesInput;
};
type preferencesTransientFields = Record<string, unknown> & Partial<Record<keyof preferencesFactoryDefineInput, never>>;
type preferencesFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<preferencesFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<preferences, Prisma.preferencesCreateInput, TTransients>;
type preferencesFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<preferencesFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: preferencesFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<preferences, Prisma.preferencesCreateInput, TTransients>;
type preferencesTraitKeys<TOptions extends preferencesFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface preferencesFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "preferences";
    build(inputData?: Partial<Prisma.preferencesCreateInput & TTransients>): PromiseLike<Prisma.preferencesCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.preferencesCreateInput & TTransients>): PromiseLike<Prisma.preferencesCreateInput>;
    buildList(list: readonly Partial<Prisma.preferencesCreateInput & TTransients>[]): PromiseLike<Prisma.preferencesCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.preferencesCreateInput & TTransients>): PromiseLike<Prisma.preferencesCreateInput[]>;
    pickForConnect(inputData: preferences): Pick<preferences, "id">;
    create(inputData?: Partial<Prisma.preferencesCreateInput & TTransients>): PromiseLike<preferences>;
    createList(list: readonly Partial<Prisma.preferencesCreateInput & TTransients>[]): PromiseLike<preferences[]>;
    createList(count: number, item?: Partial<Prisma.preferencesCreateInput & TTransients>): PromiseLike<preferences[]>;
    createForConnect(inputData?: Partial<Prisma.preferencesCreateInput & TTransients>): PromiseLike<Pick<preferences, "id">>;
}
export interface preferencesFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends preferencesFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): preferencesFactoryInterfaceWithoutTraits<TTransients>;
}
interface preferencesFactoryBuilder {
    <TOptions extends preferencesFactoryDefineOptions>(options: TOptions): preferencesFactoryInterface<{}, preferencesTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends preferencesTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends preferencesFactoryDefineOptions<TTransients>>(options: TOptions) => preferencesFactoryInterface<TTransients, preferencesTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link preferences} model.
 *
 * @param options
 * @returns factory {@link preferencesFactoryInterface}
 */
export declare const definepreferencesFactory: preferencesFactoryBuilder;
type providersFactoryDefineInput = {
    id?: string;
    provider?: string;
    provider_id?: number;
    product_id?: number;
    product_code?: number;
    game_type?: string;
    product_title?: string;
    currency?: Prisma.providersCreatecurrencyInput | Array<string>;
    status?: string;
    created_at?: Date;
    updated_at?: Date;
};
type providersTransientFields = Record<string, unknown> & Partial<Record<keyof providersFactoryDefineInput, never>>;
type providersFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<providersFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<providers, Prisma.providersCreateInput, TTransients>;
type providersFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData?: Resolver<providersFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: TraitName]: providersFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<providers, Prisma.providersCreateInput, TTransients>;
type providersTraitKeys<TOptions extends providersFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface providersFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "providers";
    build(inputData?: Partial<Prisma.providersCreateInput & TTransients>): PromiseLike<Prisma.providersCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.providersCreateInput & TTransients>): PromiseLike<Prisma.providersCreateInput>;
    buildList(list: readonly Partial<Prisma.providersCreateInput & TTransients>[]): PromiseLike<Prisma.providersCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.providersCreateInput & TTransients>): PromiseLike<Prisma.providersCreateInput[]>;
    pickForConnect(inputData: providers): Pick<providers, "id">;
    create(inputData?: Partial<Prisma.providersCreateInput & TTransients>): PromiseLike<providers>;
    createList(list: readonly Partial<Prisma.providersCreateInput & TTransients>[]): PromiseLike<providers[]>;
    createList(count: number, item?: Partial<Prisma.providersCreateInput & TTransients>): PromiseLike<providers[]>;
    createForConnect(inputData?: Partial<Prisma.providersCreateInput & TTransients>): PromiseLike<Pick<providers, "id">>;
}
export interface providersFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends providersFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): providersFactoryInterfaceWithoutTraits<TTransients>;
}
interface providersFactoryBuilder {
    <TOptions extends providersFactoryDefineOptions>(options?: TOptions): providersFactoryInterface<{}, providersTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends providersTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends providersFactoryDefineOptions<TTransients>>(options?: TOptions) => providersFactoryInterface<TTransients, providersTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link providers} model.
 *
 * @param options
 * @returns factory {@link providersFactoryInterface}
 */
export declare const defineprovidersFactory: providersFactoryBuilder;
type referral_codesusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutReferral_codesInput["create"]>;
};
type referral_codesFactoryDefineInput = {
    id?: string;
    code?: string;
    name?: string;
    commission_rate?: number;
    created_at?: Date;
    updated_at?: Date;
    users: referral_codesusersFactory | Prisma.usersCreateNestedOneWithoutReferral_codesInput;
};
type referral_codesTransientFields = Record<string, unknown> & Partial<Record<keyof referral_codesFactoryDefineInput, never>>;
type referral_codesFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<referral_codesFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<referral_codes, Prisma.referral_codesCreateInput, TTransients>;
type referral_codesFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<referral_codesFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: referral_codesFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<referral_codes, Prisma.referral_codesCreateInput, TTransients>;
type referral_codesTraitKeys<TOptions extends referral_codesFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface referral_codesFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "referral_codes";
    build(inputData?: Partial<Prisma.referral_codesCreateInput & TTransients>): PromiseLike<Prisma.referral_codesCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.referral_codesCreateInput & TTransients>): PromiseLike<Prisma.referral_codesCreateInput>;
    buildList(list: readonly Partial<Prisma.referral_codesCreateInput & TTransients>[]): PromiseLike<Prisma.referral_codesCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.referral_codesCreateInput & TTransients>): PromiseLike<Prisma.referral_codesCreateInput[]>;
    pickForConnect(inputData: referral_codes): Pick<referral_codes, "id">;
    create(inputData?: Partial<Prisma.referral_codesCreateInput & TTransients>): PromiseLike<referral_codes>;
    createList(list: readonly Partial<Prisma.referral_codesCreateInput & TTransients>[]): PromiseLike<referral_codes[]>;
    createList(count: number, item?: Partial<Prisma.referral_codesCreateInput & TTransients>): PromiseLike<referral_codes[]>;
    createForConnect(inputData?: Partial<Prisma.referral_codesCreateInput & TTransients>): PromiseLike<Pick<referral_codes, "id">>;
}
export interface referral_codesFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends referral_codesFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): referral_codesFactoryInterfaceWithoutTraits<TTransients>;
}
interface referral_codesFactoryBuilder {
    <TOptions extends referral_codesFactoryDefineOptions>(options: TOptions): referral_codesFactoryInterface<{}, referral_codesTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends referral_codesTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends referral_codesFactoryDefineOptions<TTransients>>(options: TOptions) => referral_codesFactoryInterface<TTransients, referral_codesTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link referral_codes} model.
 *
 * @param options
 * @returns factory {@link referral_codesFactoryInterface}
 */
export declare const definereferral_codesFactory: referral_codesFactoryBuilder;
type sessionsusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutSessionsInput["create"]>;
};
type sessionsFactoryDefineInput = {
    id?: string;
    token?: string;
    expired_time?: Date;
    created_at?: Date;
    updated_at?: Date;
    users: sessionsusersFactory | Prisma.usersCreateNestedOneWithoutSessionsInput;
};
type sessionsTransientFields = Record<string, unknown> & Partial<Record<keyof sessionsFactoryDefineInput, never>>;
type sessionsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<sessionsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<sessions, Prisma.sessionsCreateInput, TTransients>;
type sessionsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<sessionsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: sessionsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<sessions, Prisma.sessionsCreateInput, TTransients>;
type sessionsTraitKeys<TOptions extends sessionsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface sessionsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "sessions";
    build(inputData?: Partial<Prisma.sessionsCreateInput & TTransients>): PromiseLike<Prisma.sessionsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.sessionsCreateInput & TTransients>): PromiseLike<Prisma.sessionsCreateInput>;
    buildList(list: readonly Partial<Prisma.sessionsCreateInput & TTransients>[]): PromiseLike<Prisma.sessionsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.sessionsCreateInput & TTransients>): PromiseLike<Prisma.sessionsCreateInput[]>;
    pickForConnect(inputData: sessions): Pick<sessions, "id">;
    create(inputData?: Partial<Prisma.sessionsCreateInput & TTransients>): PromiseLike<sessions>;
    createList(list: readonly Partial<Prisma.sessionsCreateInput & TTransients>[]): PromiseLike<sessions[]>;
    createList(count: number, item?: Partial<Prisma.sessionsCreateInput & TTransients>): PromiseLike<sessions[]>;
    createForConnect(inputData?: Partial<Prisma.sessionsCreateInput & TTransients>): PromiseLike<Pick<sessions, "id">>;
}
export interface sessionsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends sessionsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): sessionsFactoryInterfaceWithoutTraits<TTransients>;
}
interface sessionsFactoryBuilder {
    <TOptions extends sessionsFactoryDefineOptions>(options: TOptions): sessionsFactoryInterface<{}, sessionsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends sessionsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends sessionsFactoryDefineOptions<TTransients>>(options: TOptions) => sessionsFactoryInterface<TTransients, sessionsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link sessions} model.
 *
 * @param options
 * @returns factory {@link sessionsFactoryInterface}
 */
export declare const definesessionsFactory: sessionsFactoryBuilder;
type settingsFactoryDefineInput = {
    id?: string;
    name?: string;
    referral_code_count?: number;
    referral_commission_rate?: number;
    vip_level?: Prisma.JsonNullValueInput | Prisma.InputJsonValue;
    commission?: Prisma.JsonNullValueInput | Prisma.InputJsonValue;
    rates?: Prisma.JsonNullValueInput | Prisma.InputJsonValue;
    created_at?: Date;
    updated_at?: Date;
};
type settingsTransientFields = Record<string, unknown> & Partial<Record<keyof settingsFactoryDefineInput, never>>;
type settingsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<settingsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<settings, Prisma.settingsCreateInput, TTransients>;
type settingsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData?: Resolver<settingsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: TraitName]: settingsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<settings, Prisma.settingsCreateInput, TTransients>;
type settingsTraitKeys<TOptions extends settingsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface settingsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "settings";
    build(inputData?: Partial<Prisma.settingsCreateInput & TTransients>): PromiseLike<Prisma.settingsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.settingsCreateInput & TTransients>): PromiseLike<Prisma.settingsCreateInput>;
    buildList(list: readonly Partial<Prisma.settingsCreateInput & TTransients>[]): PromiseLike<Prisma.settingsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.settingsCreateInput & TTransients>): PromiseLike<Prisma.settingsCreateInput[]>;
    pickForConnect(inputData: settings): Pick<settings, "id">;
    create(inputData?: Partial<Prisma.settingsCreateInput & TTransients>): PromiseLike<settings>;
    createList(list: readonly Partial<Prisma.settingsCreateInput & TTransients>[]): PromiseLike<settings[]>;
    createList(count: number, item?: Partial<Prisma.settingsCreateInput & TTransients>): PromiseLike<settings[]>;
    createForConnect(inputData?: Partial<Prisma.settingsCreateInput & TTransients>): PromiseLike<Pick<settings, "id">>;
}
export interface settingsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends settingsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): settingsFactoryInterfaceWithoutTraits<TTransients>;
}
interface settingsFactoryBuilder {
    <TOptions extends settingsFactoryDefineOptions>(options?: TOptions): settingsFactoryInterface<{}, settingsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends settingsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends settingsFactoryDefineOptions<TTransients>>(options?: TOptions) => settingsFactoryInterface<TTransients, settingsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link settings} model.
 *
 * @param options
 * @returns factory {@link settingsFactoryInterface}
 */
export declare const definesettingsFactory: settingsFactoryBuilder;
type sportsFactoryDefineInput = {
    id?: string;
    image?: string | null;
    provider?: string;
    game_type?: string;
    product_title?: string;
    provider_id?: number;
    product_id?: number;
    product_code?: number;
    currency?: Prisma.sportsCreatecurrencyInput | Array<string>;
    status?: string;
    state?: boolean;
    order?: number;
    created_at?: Date;
    updated_at?: Date;
};
type sportsTransientFields = Record<string, unknown> & Partial<Record<keyof sportsFactoryDefineInput, never>>;
type sportsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<sportsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<sports, Prisma.sportsCreateInput, TTransients>;
type sportsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData?: Resolver<sportsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: TraitName]: sportsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<sports, Prisma.sportsCreateInput, TTransients>;
type sportsTraitKeys<TOptions extends sportsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface sportsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "sports";
    build(inputData?: Partial<Prisma.sportsCreateInput & TTransients>): PromiseLike<Prisma.sportsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.sportsCreateInput & TTransients>): PromiseLike<Prisma.sportsCreateInput>;
    buildList(list: readonly Partial<Prisma.sportsCreateInput & TTransients>[]): PromiseLike<Prisma.sportsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.sportsCreateInput & TTransients>): PromiseLike<Prisma.sportsCreateInput[]>;
    pickForConnect(inputData: sports): Pick<sports, "id">;
    create(inputData?: Partial<Prisma.sportsCreateInput & TTransients>): PromiseLike<sports>;
    createList(list: readonly Partial<Prisma.sportsCreateInput & TTransients>[]): PromiseLike<sports[]>;
    createList(count: number, item?: Partial<Prisma.sportsCreateInput & TTransients>): PromiseLike<sports[]>;
    createForConnect(inputData?: Partial<Prisma.sportsCreateInput & TTransients>): PromiseLike<Pick<sports, "id">>;
}
export interface sportsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends sportsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): sportsFactoryInterfaceWithoutTraits<TTransients>;
}
interface sportsFactoryBuilder {
    <TOptions extends sportsFactoryDefineOptions>(options?: TOptions): sportsFactoryInterface<{}, sportsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends sportsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends sportsFactoryDefineOptions<TTransients>>(options?: TOptions) => sportsFactoryInterface<TTransients, sportsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link sports} model.
 *
 * @param options
 * @returns factory {@link sportsFactoryInterface}
 */
export declare const definesportsFactory: sportsFactoryBuilder;
type transactionsusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutTransactionsInput["create"]>;
};
type transactionsFactoryDefineInput = {
    id?: string;
    related_id?: string | null;
    tnx_id?: string | null;
    amount?: number;
    before_amount?: number;
    after_amount?: number;
    currency_name?: string;
    type?: string;
    type_description?: string | null;
    game_name?: string | null;
    game_id?: string | null;
    path?: Prisma.NullableJsonNullValueInput | Prisma.InputJsonValue;
    category?: string | null;
    provider?: string | null;
    created_at?: Date;
    updated_at?: Date;
    users: transactionsusersFactory | Prisma.usersCreateNestedOneWithoutTransactionsInput;
};
type transactionsTransientFields = Record<string, unknown> & Partial<Record<keyof transactionsFactoryDefineInput, never>>;
type transactionsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<transactionsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<transactions, Prisma.transactionsCreateInput, TTransients>;
type transactionsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<transactionsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: transactionsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<transactions, Prisma.transactionsCreateInput, TTransients>;
type transactionsTraitKeys<TOptions extends transactionsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface transactionsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "transactions";
    build(inputData?: Partial<Prisma.transactionsCreateInput & TTransients>): PromiseLike<Prisma.transactionsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.transactionsCreateInput & TTransients>): PromiseLike<Prisma.transactionsCreateInput>;
    buildList(list: readonly Partial<Prisma.transactionsCreateInput & TTransients>[]): PromiseLike<Prisma.transactionsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.transactionsCreateInput & TTransients>): PromiseLike<Prisma.transactionsCreateInput[]>;
    pickForConnect(inputData: transactions): Pick<transactions, "id">;
    create(inputData?: Partial<Prisma.transactionsCreateInput & TTransients>): PromiseLike<transactions>;
    createList(list: readonly Partial<Prisma.transactionsCreateInput & TTransients>[]): PromiseLike<transactions[]>;
    createList(count: number, item?: Partial<Prisma.transactionsCreateInput & TTransients>): PromiseLike<transactions[]>;
    createForConnect(inputData?: Partial<Prisma.transactionsCreateInput & TTransients>): PromiseLike<Pick<transactions, "id">>;
}
export interface transactionsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends transactionsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): transactionsFactoryInterfaceWithoutTraits<TTransients>;
}
interface transactionsFactoryBuilder {
    <TOptions extends transactionsFactoryDefineOptions>(options: TOptions): transactionsFactoryInterface<{}, transactionsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends transactionsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends transactionsFactoryDefineOptions<TTransients>>(options: TOptions) => transactionsFactoryInterface<TTransients, transactionsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link transactions} model.
 *
 * @param options
 * @returns factory {@link transactionsFactoryInterface}
 */
export declare const definetransactionsFactory: transactionsFactoryBuilder;
type userscurrenciesFactory = {
    _factoryFor: "currencies";
    build: () => PromiseLike<Prisma.currenciesCreateNestedOneWithoutUsersInput["create"]>;
};
type usersusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutOther_usersInput["create"]>;
};
type usersFactoryDefineInput = {
    id?: string;
    username?: string;
    email?: string;
    phone?: string | null;
    first_name?: string | null;
    last_name?: string | null;
    country?: Prisma.NullableJsonNullValueInput | Prisma.InputJsonValue;
    email_verified?: boolean;
    phone_verified?: boolean;
    kyc_verified?: boolean;
    deposit_count?: number;
    currency?: string;
    invite_code?: string | null;
    path?: Prisma.JsonNullValueInput | Prisma.InputJsonValue;
    avatar?: string;
    status?: string;
    role?: string;
    password?: string;
    referral_init?: boolean;
    affiliate_init?: boolean;
    created_at?: Date;
    updated_at?: Date;
    ag_logs?: Prisma.ag_logsCreateNestedManyWithoutUsersInput;
    ag_payin_logs?: Prisma.ag_payin_logsCreateNestedManyWithoutUsersInput;
    ag_payout_logs?: Prisma.ag_payout_logsCreateNestedManyWithoutUsersInput;
    auth_logs?: Prisma.auth_logsCreateNestedManyWithoutUsersInput;
    balances?: Prisma.balancesCreateNestedManyWithoutUsersInput;
    casino_logs?: Prisma.casino_logsCreateNestedManyWithoutUsersInput;
    deposits?: Prisma.depositsCreateNestedManyWithoutUsersInput;
    gs_pay_deposit_logs?: Prisma.gs_pay_deposit_logsCreateNestedManyWithoutUsersInput;
    gs_pay_withdraw_logs?: Prisma.gs_pay_withdraw_logsCreateNestedManyWithoutUsersInput;
    kycs?: Prisma.kycsCreateNestedManyWithoutUsersInput;
    nowpay_deposit_logs?: Prisma.nowpay_deposit_logsCreateNestedManyWithoutUsersInput;
    otps?: Prisma.otpsCreateNestedManyWithoutUsersInput;
    password_logs_password_logs_actor_idTousers?: Prisma.password_logsCreateNestedManyWithoutUsers_password_logs_actor_idTousersInput;
    password_logs_password_logs_user_idTousers?: Prisma.password_logsCreateNestedManyWithoutUsers_password_logs_user_idTousersInput;
    player_bonuses?: Prisma.player_bonusesCreateNestedManyWithoutUsersInput;
    preferences?: Prisma.preferencesCreateNestedManyWithoutUsersInput;
    referral_codes?: Prisma.referral_codesCreateNestedManyWithoutUsersInput;
    sessions?: Prisma.sessionsCreateNestedManyWithoutUsersInput;
    transactions?: Prisma.transactionsCreateNestedManyWithoutUsersInput;
    currencies?: userscurrenciesFactory | Prisma.currenciesCreateNestedOneWithoutUsersInput;
    users?: usersusersFactory | Prisma.usersCreateNestedOneWithoutOther_usersInput;
    other_users?: Prisma.usersCreateNestedManyWithoutUsersInput;
    vip_cashbacks?: Prisma.vip_cashbacksCreateNestedManyWithoutUsersInput;
    vip_level_up_bonuses?: Prisma.vip_level_up_bonusesCreateNestedManyWithoutUsersInput;
    vip_spin_rewards?: Prisma.vip_spin_rewardsCreateNestedManyWithoutUsersInput;
    withdraws?: Prisma.withdrawsCreateNestedManyWithoutUsersInput;
};
type usersTransientFields = Record<string, unknown> & Partial<Record<keyof usersFactoryDefineInput, never>>;
type usersFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<usersFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<users, Prisma.usersCreateInput, TTransients>;
type usersFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData?: Resolver<usersFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: TraitName]: usersFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<users, Prisma.usersCreateInput, TTransients>;
type usersTraitKeys<TOptions extends usersFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface usersFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "users";
    build(inputData?: Partial<Prisma.usersCreateInput & TTransients>): PromiseLike<Prisma.usersCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.usersCreateInput & TTransients>): PromiseLike<Prisma.usersCreateInput>;
    buildList(list: readonly Partial<Prisma.usersCreateInput & TTransients>[]): PromiseLike<Prisma.usersCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.usersCreateInput & TTransients>): PromiseLike<Prisma.usersCreateInput[]>;
    pickForConnect(inputData: users): Pick<users, "id">;
    create(inputData?: Partial<Prisma.usersCreateInput & TTransients>): PromiseLike<users>;
    createList(list: readonly Partial<Prisma.usersCreateInput & TTransients>[]): PromiseLike<users[]>;
    createList(count: number, item?: Partial<Prisma.usersCreateInput & TTransients>): PromiseLike<users[]>;
    createForConnect(inputData?: Partial<Prisma.usersCreateInput & TTransients>): PromiseLike<Pick<users, "id">>;
}
export interface usersFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends usersFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): usersFactoryInterfaceWithoutTraits<TTransients>;
}
interface usersFactoryBuilder {
    <TOptions extends usersFactoryDefineOptions>(options?: TOptions): usersFactoryInterface<{}, usersTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends usersTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends usersFactoryDefineOptions<TTransients>>(options?: TOptions) => usersFactoryInterface<TTransients, usersTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link users} model.
 *
 * @param options
 * @returns factory {@link usersFactoryInterface}
 */
export declare const defineusersFactory: usersFactoryBuilder;
type vip_cashbacksusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutVip_cashbacksInput["create"]>;
};
type vip_cashbacksFactoryDefineInput = {
    id?: string;
    tiers_name?: string;
    amount?: number;
    claimed?: boolean;
    currency?: string;
    type?: string;
    created_at?: Date;
    updated_at?: Date;
    users: vip_cashbacksusersFactory | Prisma.usersCreateNestedOneWithoutVip_cashbacksInput;
};
type vip_cashbacksTransientFields = Record<string, unknown> & Partial<Record<keyof vip_cashbacksFactoryDefineInput, never>>;
type vip_cashbacksFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<vip_cashbacksFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<vip_cashbacks, Prisma.vip_cashbacksCreateInput, TTransients>;
type vip_cashbacksFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<vip_cashbacksFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: vip_cashbacksFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<vip_cashbacks, Prisma.vip_cashbacksCreateInput, TTransients>;
type vip_cashbacksTraitKeys<TOptions extends vip_cashbacksFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface vip_cashbacksFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "vip_cashbacks";
    build(inputData?: Partial<Prisma.vip_cashbacksCreateInput & TTransients>): PromiseLike<Prisma.vip_cashbacksCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.vip_cashbacksCreateInput & TTransients>): PromiseLike<Prisma.vip_cashbacksCreateInput>;
    buildList(list: readonly Partial<Prisma.vip_cashbacksCreateInput & TTransients>[]): PromiseLike<Prisma.vip_cashbacksCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.vip_cashbacksCreateInput & TTransients>): PromiseLike<Prisma.vip_cashbacksCreateInput[]>;
    pickForConnect(inputData: vip_cashbacks): Pick<vip_cashbacks, "id">;
    create(inputData?: Partial<Prisma.vip_cashbacksCreateInput & TTransients>): PromiseLike<vip_cashbacks>;
    createList(list: readonly Partial<Prisma.vip_cashbacksCreateInput & TTransients>[]): PromiseLike<vip_cashbacks[]>;
    createList(count: number, item?: Partial<Prisma.vip_cashbacksCreateInput & TTransients>): PromiseLike<vip_cashbacks[]>;
    createForConnect(inputData?: Partial<Prisma.vip_cashbacksCreateInput & TTransients>): PromiseLike<Pick<vip_cashbacks, "id">>;
}
export interface vip_cashbacksFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends vip_cashbacksFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): vip_cashbacksFactoryInterfaceWithoutTraits<TTransients>;
}
interface vip_cashbacksFactoryBuilder {
    <TOptions extends vip_cashbacksFactoryDefineOptions>(options: TOptions): vip_cashbacksFactoryInterface<{}, vip_cashbacksTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends vip_cashbacksTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends vip_cashbacksFactoryDefineOptions<TTransients>>(options: TOptions) => vip_cashbacksFactoryInterface<TTransients, vip_cashbacksTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link vip_cashbacks} model.
 *
 * @param options
 * @returns factory {@link vip_cashbacksFactoryInterface}
 */
export declare const definevip_cashbacksFactory: vip_cashbacksFactoryBuilder;
type vip_level_up_bonusesusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutVip_level_up_bonusesInput["create"]>;
};
type vip_level_up_bonusesFactoryDefineInput = {
    id?: string;
    claimed?: boolean;
    amount?: number;
    level_name?: string;
    level_xp?: number;
    created_at?: Date;
    updated_at?: Date;
    users: vip_level_up_bonusesusersFactory | Prisma.usersCreateNestedOneWithoutVip_level_up_bonusesInput;
};
type vip_level_up_bonusesTransientFields = Record<string, unknown> & Partial<Record<keyof vip_level_up_bonusesFactoryDefineInput, never>>;
type vip_level_up_bonusesFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<vip_level_up_bonusesFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<vip_level_up_bonuses, Prisma.vip_level_up_bonusesCreateInput, TTransients>;
type vip_level_up_bonusesFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<vip_level_up_bonusesFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: vip_level_up_bonusesFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<vip_level_up_bonuses, Prisma.vip_level_up_bonusesCreateInput, TTransients>;
type vip_level_up_bonusesTraitKeys<TOptions extends vip_level_up_bonusesFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface vip_level_up_bonusesFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "vip_level_up_bonuses";
    build(inputData?: Partial<Prisma.vip_level_up_bonusesCreateInput & TTransients>): PromiseLike<Prisma.vip_level_up_bonusesCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.vip_level_up_bonusesCreateInput & TTransients>): PromiseLike<Prisma.vip_level_up_bonusesCreateInput>;
    buildList(list: readonly Partial<Prisma.vip_level_up_bonusesCreateInput & TTransients>[]): PromiseLike<Prisma.vip_level_up_bonusesCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.vip_level_up_bonusesCreateInput & TTransients>): PromiseLike<Prisma.vip_level_up_bonusesCreateInput[]>;
    pickForConnect(inputData: vip_level_up_bonuses): Pick<vip_level_up_bonuses, "id">;
    create(inputData?: Partial<Prisma.vip_level_up_bonusesCreateInput & TTransients>): PromiseLike<vip_level_up_bonuses>;
    createList(list: readonly Partial<Prisma.vip_level_up_bonusesCreateInput & TTransients>[]): PromiseLike<vip_level_up_bonuses[]>;
    createList(count: number, item?: Partial<Prisma.vip_level_up_bonusesCreateInput & TTransients>): PromiseLike<vip_level_up_bonuses[]>;
    createForConnect(inputData?: Partial<Prisma.vip_level_up_bonusesCreateInput & TTransients>): PromiseLike<Pick<vip_level_up_bonuses, "id">>;
}
export interface vip_level_up_bonusesFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends vip_level_up_bonusesFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): vip_level_up_bonusesFactoryInterfaceWithoutTraits<TTransients>;
}
interface vip_level_up_bonusesFactoryBuilder {
    <TOptions extends vip_level_up_bonusesFactoryDefineOptions>(options: TOptions): vip_level_up_bonusesFactoryInterface<{}, vip_level_up_bonusesTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends vip_level_up_bonusesTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends vip_level_up_bonusesFactoryDefineOptions<TTransients>>(options: TOptions) => vip_level_up_bonusesFactoryInterface<TTransients, vip_level_up_bonusesTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link vip_level_up_bonuses} model.
 *
 * @param options
 * @returns factory {@link vip_level_up_bonusesFactoryInterface}
 */
export declare const definevip_level_up_bonusesFactory: vip_level_up_bonusesFactoryBuilder;
type vip_levelsvip_tiersFactory = {
    _factoryFor: "vip_tiers";
    build: () => PromiseLike<Prisma.vip_tiersCreateNestedOneWithoutVip_levelsInput["create"]>;
};
type vip_levelsFactoryDefineInput = {
    id?: string;
    level_name?: string;
    xp?: number;
    created_at?: Date;
    updated_at?: Date;
    vip_tiers: vip_levelsvip_tiersFactory | Prisma.vip_tiersCreateNestedOneWithoutVip_levelsInput;
};
type vip_levelsTransientFields = Record<string, unknown> & Partial<Record<keyof vip_levelsFactoryDefineInput, never>>;
type vip_levelsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<vip_levelsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<vip_levels, Prisma.vip_levelsCreateInput, TTransients>;
type vip_levelsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<vip_levelsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: vip_levelsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<vip_levels, Prisma.vip_levelsCreateInput, TTransients>;
type vip_levelsTraitKeys<TOptions extends vip_levelsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface vip_levelsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "vip_levels";
    build(inputData?: Partial<Prisma.vip_levelsCreateInput & TTransients>): PromiseLike<Prisma.vip_levelsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.vip_levelsCreateInput & TTransients>): PromiseLike<Prisma.vip_levelsCreateInput>;
    buildList(list: readonly Partial<Prisma.vip_levelsCreateInput & TTransients>[]): PromiseLike<Prisma.vip_levelsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.vip_levelsCreateInput & TTransients>): PromiseLike<Prisma.vip_levelsCreateInput[]>;
    pickForConnect(inputData: vip_levels): Pick<vip_levels, "id">;
    create(inputData?: Partial<Prisma.vip_levelsCreateInput & TTransients>): PromiseLike<vip_levels>;
    createList(list: readonly Partial<Prisma.vip_levelsCreateInput & TTransients>[]): PromiseLike<vip_levels[]>;
    createList(count: number, item?: Partial<Prisma.vip_levelsCreateInput & TTransients>): PromiseLike<vip_levels[]>;
    createForConnect(inputData?: Partial<Prisma.vip_levelsCreateInput & TTransients>): PromiseLike<Pick<vip_levels, "id">>;
}
export interface vip_levelsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends vip_levelsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): vip_levelsFactoryInterfaceWithoutTraits<TTransients>;
}
interface vip_levelsFactoryBuilder {
    <TOptions extends vip_levelsFactoryDefineOptions>(options: TOptions): vip_levelsFactoryInterface<{}, vip_levelsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends vip_levelsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends vip_levelsFactoryDefineOptions<TTransients>>(options: TOptions) => vip_levelsFactoryInterface<TTransients, vip_levelsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link vip_levels} model.
 *
 * @param options
 * @returns factory {@link vip_levelsFactoryInterface}
 */
export declare const definevip_levelsFactory: vip_levelsFactoryBuilder;
type vip_spin_prizesvip_tiersFactory = {
    _factoryFor: "vip_tiers";
    build: () => PromiseLike<Prisma.vip_tiersCreateNestedOneWithoutVip_spin_prizesInput["create"]>;
};
type vip_spin_prizesFactoryDefineInput = {
    id?: string;
    prizes?: Prisma.JsonNullValueInput | Prisma.InputJsonValue;
    created_at?: Date;
    updated_at?: Date;
    vip_tiers: vip_spin_prizesvip_tiersFactory | Prisma.vip_tiersCreateNestedOneWithoutVip_spin_prizesInput;
};
type vip_spin_prizesTransientFields = Record<string, unknown> & Partial<Record<keyof vip_spin_prizesFactoryDefineInput, never>>;
type vip_spin_prizesFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<vip_spin_prizesFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<vip_spin_prizes, Prisma.vip_spin_prizesCreateInput, TTransients>;
type vip_spin_prizesFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<vip_spin_prizesFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: vip_spin_prizesFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<vip_spin_prizes, Prisma.vip_spin_prizesCreateInput, TTransients>;
type vip_spin_prizesTraitKeys<TOptions extends vip_spin_prizesFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface vip_spin_prizesFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "vip_spin_prizes";
    build(inputData?: Partial<Prisma.vip_spin_prizesCreateInput & TTransients>): PromiseLike<Prisma.vip_spin_prizesCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.vip_spin_prizesCreateInput & TTransients>): PromiseLike<Prisma.vip_spin_prizesCreateInput>;
    buildList(list: readonly Partial<Prisma.vip_spin_prizesCreateInput & TTransients>[]): PromiseLike<Prisma.vip_spin_prizesCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.vip_spin_prizesCreateInput & TTransients>): PromiseLike<Prisma.vip_spin_prizesCreateInput[]>;
    pickForConnect(inputData: vip_spin_prizes): Pick<vip_spin_prizes, "id">;
    create(inputData?: Partial<Prisma.vip_spin_prizesCreateInput & TTransients>): PromiseLike<vip_spin_prizes>;
    createList(list: readonly Partial<Prisma.vip_spin_prizesCreateInput & TTransients>[]): PromiseLike<vip_spin_prizes[]>;
    createList(count: number, item?: Partial<Prisma.vip_spin_prizesCreateInput & TTransients>): PromiseLike<vip_spin_prizes[]>;
    createForConnect(inputData?: Partial<Prisma.vip_spin_prizesCreateInput & TTransients>): PromiseLike<Pick<vip_spin_prizes, "id">>;
}
export interface vip_spin_prizesFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends vip_spin_prizesFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): vip_spin_prizesFactoryInterfaceWithoutTraits<TTransients>;
}
interface vip_spin_prizesFactoryBuilder {
    <TOptions extends vip_spin_prizesFactoryDefineOptions>(options: TOptions): vip_spin_prizesFactoryInterface<{}, vip_spin_prizesTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends vip_spin_prizesTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends vip_spin_prizesFactoryDefineOptions<TTransients>>(options: TOptions) => vip_spin_prizesFactoryInterface<TTransients, vip_spin_prizesTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link vip_spin_prizes} model.
 *
 * @param options
 * @returns factory {@link vip_spin_prizesFactoryInterface}
 */
export declare const definevip_spin_prizesFactory: vip_spin_prizesFactoryBuilder;
type vip_spin_rewardsusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutVip_spin_rewardsInput["create"]>;
};
type vip_spin_rewardsFactoryDefineInput = {
    id?: string;
    amount?: number;
    claimed?: boolean;
    currency?: string;
    created_at?: Date;
    updated_at?: Date;
    users: vip_spin_rewardsusersFactory | Prisma.usersCreateNestedOneWithoutVip_spin_rewardsInput;
};
type vip_spin_rewardsTransientFields = Record<string, unknown> & Partial<Record<keyof vip_spin_rewardsFactoryDefineInput, never>>;
type vip_spin_rewardsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<vip_spin_rewardsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<vip_spin_rewards, Prisma.vip_spin_rewardsCreateInput, TTransients>;
type vip_spin_rewardsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<vip_spin_rewardsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: vip_spin_rewardsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<vip_spin_rewards, Prisma.vip_spin_rewardsCreateInput, TTransients>;
type vip_spin_rewardsTraitKeys<TOptions extends vip_spin_rewardsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface vip_spin_rewardsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "vip_spin_rewards";
    build(inputData?: Partial<Prisma.vip_spin_rewardsCreateInput & TTransients>): PromiseLike<Prisma.vip_spin_rewardsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.vip_spin_rewardsCreateInput & TTransients>): PromiseLike<Prisma.vip_spin_rewardsCreateInput>;
    buildList(list: readonly Partial<Prisma.vip_spin_rewardsCreateInput & TTransients>[]): PromiseLike<Prisma.vip_spin_rewardsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.vip_spin_rewardsCreateInput & TTransients>): PromiseLike<Prisma.vip_spin_rewardsCreateInput[]>;
    pickForConnect(inputData: vip_spin_rewards): Pick<vip_spin_rewards, "id">;
    create(inputData?: Partial<Prisma.vip_spin_rewardsCreateInput & TTransients>): PromiseLike<vip_spin_rewards>;
    createList(list: readonly Partial<Prisma.vip_spin_rewardsCreateInput & TTransients>[]): PromiseLike<vip_spin_rewards[]>;
    createList(count: number, item?: Partial<Prisma.vip_spin_rewardsCreateInput & TTransients>): PromiseLike<vip_spin_rewards[]>;
    createForConnect(inputData?: Partial<Prisma.vip_spin_rewardsCreateInput & TTransients>): PromiseLike<Pick<vip_spin_rewards, "id">>;
}
export interface vip_spin_rewardsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends vip_spin_rewardsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): vip_spin_rewardsFactoryInterfaceWithoutTraits<TTransients>;
}
interface vip_spin_rewardsFactoryBuilder {
    <TOptions extends vip_spin_rewardsFactoryDefineOptions>(options: TOptions): vip_spin_rewardsFactoryInterface<{}, vip_spin_rewardsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends vip_spin_rewardsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends vip_spin_rewardsFactoryDefineOptions<TTransients>>(options: TOptions) => vip_spin_rewardsFactoryInterface<TTransients, vip_spin_rewardsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link vip_spin_rewards} model.
 *
 * @param options
 * @returns factory {@link vip_spin_rewardsFactoryInterface}
 */
export declare const definevip_spin_rewardsFactory: vip_spin_rewardsFactoryBuilder;
type vip_tiersFactoryDefineInput = {
    id?: string;
    tiers_name?: string;
    icon?: string;
    order?: number;
    level_up_bonus?: number;
    weekly_cashback?: boolean;
    weekly_cashback_min?: number;
    weekly_cashback_percent?: number;
    monthly_cashback?: boolean;
    monthly_cashback_min?: number;
    monthly_cashback_percent?: number;
    no_fee_withdrawal?: boolean;
    created_at?: Date;
    updated_at?: Date;
    vip_levels?: Prisma.vip_levelsCreateNestedManyWithoutVip_tiersInput;
    vip_spin_prizes?: Prisma.vip_spin_prizesCreateNestedManyWithoutVip_tiersInput;
};
type vip_tiersTransientFields = Record<string, unknown> & Partial<Record<keyof vip_tiersFactoryDefineInput, never>>;
type vip_tiersFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<vip_tiersFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<vip_tiers, Prisma.vip_tiersCreateInput, TTransients>;
type vip_tiersFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData?: Resolver<vip_tiersFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: TraitName]: vip_tiersFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<vip_tiers, Prisma.vip_tiersCreateInput, TTransients>;
type vip_tiersTraitKeys<TOptions extends vip_tiersFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface vip_tiersFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "vip_tiers";
    build(inputData?: Partial<Prisma.vip_tiersCreateInput & TTransients>): PromiseLike<Prisma.vip_tiersCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.vip_tiersCreateInput & TTransients>): PromiseLike<Prisma.vip_tiersCreateInput>;
    buildList(list: readonly Partial<Prisma.vip_tiersCreateInput & TTransients>[]): PromiseLike<Prisma.vip_tiersCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.vip_tiersCreateInput & TTransients>): PromiseLike<Prisma.vip_tiersCreateInput[]>;
    pickForConnect(inputData: vip_tiers): Pick<vip_tiers, "id">;
    create(inputData?: Partial<Prisma.vip_tiersCreateInput & TTransients>): PromiseLike<vip_tiers>;
    createList(list: readonly Partial<Prisma.vip_tiersCreateInput & TTransients>[]): PromiseLike<vip_tiers[]>;
    createList(count: number, item?: Partial<Prisma.vip_tiersCreateInput & TTransients>): PromiseLike<vip_tiers[]>;
    createForConnect(inputData?: Partial<Prisma.vip_tiersCreateInput & TTransients>): PromiseLike<Pick<vip_tiers, "id">>;
}
export interface vip_tiersFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends vip_tiersFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): vip_tiersFactoryInterfaceWithoutTraits<TTransients>;
}
interface vip_tiersFactoryBuilder {
    <TOptions extends vip_tiersFactoryDefineOptions>(options?: TOptions): vip_tiersFactoryInterface<{}, vip_tiersTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends vip_tiersTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends vip_tiersFactoryDefineOptions<TTransients>>(options?: TOptions) => vip_tiersFactoryInterface<TTransients, vip_tiersTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link vip_tiers} model.
 *
 * @param options
 * @returns factory {@link vip_tiersFactoryInterface}
 */
export declare const definevip_tiersFactory: vip_tiersFactoryBuilder;
type withdrawscurrenciesFactory = {
    _factoryFor: "currencies";
    build: () => PromiseLike<Prisma.currenciesCreateNestedOneWithoutWithdrawsInput["create"]>;
};
type withdrawsusersFactory = {
    _factoryFor: "users";
    build: () => PromiseLike<Prisma.usersCreateNestedOneWithoutWithdrawsInput["create"]>;
};
type withdrawsFactoryDefineInput = {
    id?: string;
    currency?: string;
    amount?: number;
    status?: string;
    payout_type?: string;
    description?: string | null;
    gateway_order_id?: string | null;
    data?: Prisma.NullableJsonNullValueInput | Prisma.InputJsonValue;
    created_at?: Date;
    updated_at?: Date;
    ag_payout_logs?: Prisma.ag_payout_logsCreateNestedManyWithoutWithdrawsInput;
    currencies: withdrawscurrenciesFactory | Prisma.currenciesCreateNestedOneWithoutWithdrawsInput;
    users: withdrawsusersFactory | Prisma.usersCreateNestedOneWithoutWithdrawsInput;
};
type withdrawsTransientFields = Record<string, unknown> & Partial<Record<keyof withdrawsFactoryDefineInput, never>>;
type withdrawsFactoryTrait<TTransients extends Record<string, unknown>> = {
    data?: Resolver<Partial<withdrawsFactoryDefineInput>, BuildDataOptions<TTransients>>;
} & CallbackDefineOptions<withdraws, Prisma.withdrawsCreateInput, TTransients>;
type withdrawsFactoryDefineOptions<TTransients extends Record<string, unknown> = Record<string, unknown>> = {
    defaultData: Resolver<withdrawsFactoryDefineInput, BuildDataOptions<TTransients>>;
    traits?: {
        [traitName: string | symbol]: withdrawsFactoryTrait<TTransients>;
    };
} & CallbackDefineOptions<withdraws, Prisma.withdrawsCreateInput, TTransients>;
type withdrawsTraitKeys<TOptions extends withdrawsFactoryDefineOptions<any>> = Exclude<keyof TOptions["traits"], number>;
export interface withdrawsFactoryInterfaceWithoutTraits<TTransients extends Record<string, unknown>> {
    readonly _factoryFor: "withdraws";
    build(inputData?: Partial<Prisma.withdrawsCreateInput & TTransients>): PromiseLike<Prisma.withdrawsCreateInput>;
    buildCreateInput(inputData?: Partial<Prisma.withdrawsCreateInput & TTransients>): PromiseLike<Prisma.withdrawsCreateInput>;
    buildList(list: readonly Partial<Prisma.withdrawsCreateInput & TTransients>[]): PromiseLike<Prisma.withdrawsCreateInput[]>;
    buildList(count: number, item?: Partial<Prisma.withdrawsCreateInput & TTransients>): PromiseLike<Prisma.withdrawsCreateInput[]>;
    pickForConnect(inputData: withdraws): Pick<withdraws, "id">;
    create(inputData?: Partial<Prisma.withdrawsCreateInput & TTransients>): PromiseLike<withdraws>;
    createList(list: readonly Partial<Prisma.withdrawsCreateInput & TTransients>[]): PromiseLike<withdraws[]>;
    createList(count: number, item?: Partial<Prisma.withdrawsCreateInput & TTransients>): PromiseLike<withdraws[]>;
    createForConnect(inputData?: Partial<Prisma.withdrawsCreateInput & TTransients>): PromiseLike<Pick<withdraws, "id">>;
}
export interface withdrawsFactoryInterface<TTransients extends Record<string, unknown> = Record<string, unknown>, TTraitName extends TraitName = TraitName> extends withdrawsFactoryInterfaceWithoutTraits<TTransients> {
    use(name: TTraitName, ...names: readonly TTraitName[]): withdrawsFactoryInterfaceWithoutTraits<TTransients>;
}
interface withdrawsFactoryBuilder {
    <TOptions extends withdrawsFactoryDefineOptions>(options: TOptions): withdrawsFactoryInterface<{}, withdrawsTraitKeys<TOptions>>;
    withTransientFields: <TTransients extends withdrawsTransientFields>(defaultTransientFieldValues: TTransients) => <TOptions extends withdrawsFactoryDefineOptions<TTransients>>(options: TOptions) => withdrawsFactoryInterface<TTransients, withdrawsTraitKeys<TOptions>>;
}
/**
 * Define factory for {@link withdraws} model.
 *
 * @param options
 * @returns factory {@link withdrawsFactoryInterface}
 */
export declare const definewithdrawsFactory: withdrawsFactoryBuilder;
