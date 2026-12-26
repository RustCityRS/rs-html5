import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Model } from '../../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import type { BuildNPCMain } from '../../assetbuilder/jobs/buildnpc/BuildNPCMain';
import type { Js5Index } from '../../../../js5/index/Js5Index';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { NPCType } from './NPCType';

// 783 obf: bootstrap.bys
// 783 obf: bootstrap.bys.a
export class NPCTypeList {
    readonly #field_1;

    #field_3: unknown;

    readonly #field_4;

    readonly #field_5;

    readonly #field_6;

    readonly #field_7;

    readonly #field_8;

    readonly #field_9;

    readonly #field_10;

    readonly #field_11;

    readonly #field_12;

    readonly #field_13;

    // 783 obf: bootstrap.bys.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._qe
        field_650: unknown;
        // 783 obf: bootstrap._qf
        field_604: unknown;
        // 783 obf: bootstrap._qh
        field_2051: boolean;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 783 obf: bootstrap._ie
        field_2052: typeof ConfigProvider;
        // 783 obf: bootstrap._qk
        field_2053: unknown;
    }) {
        if (arg0.field_650 === undefined || arg0.field_604 === undefined || arg0.field_2051 === undefined || arg0.js5ResourceProvider === null || arg0.field_2052 === undefined || arg0.field_2053 === undefined) {
            throw new Error('1776 ');
        }

        this.#field_8 = new LRUCache<NPCType>({ cacheSize: 64 });

        this.#field_9 = new LRUCache<{
            // 783 obf: bootstrap._nj
            renderModel: ModelRT7;
        }>({
            cacheSize: 50,

            // 783 obf: bootstrap.bys._qc
            method_432(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_65();
            },

            // 783 obf: bootstrap.bys._qd
            method_431(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_66();
            }
        });

        this.#field_10 = new LRUCache<BuildNPCMain>({ cacheSize: 100 });

        this.#field_11 = new LRUCache<ModelRT7>({
            cacheSize: 5,

            // 783 obf: bootstrap.bys._qc
            method_432(arg0: ModelRT7): void {
                arg0.method_65();
            },

            // 783 obf: bootstrap.bys._qd
            method_431(arg0: ModelRT7): void {
                arg0.method_66();
            }
        });

        this.#field_12 = new LRUCache<Model>({ cacheSize: 5 });

        this.#field_1 = arg0.field_650;
        const var2: {
            // 783 obf: bootstrap.id
            id: number;
        } | null = arg0.field_604 as {
            // 783 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_3 = arg0.field_2051;
        this.#field_4 = arg0.js5ResourceProvider;
        this.#field_6 = arg0.field_2052;
        this.#field_7 = arg0.field_2053;
        const var14 = this.#field_4.method_309(Js5Archive.field_1004)!.method_553();
        this.#field_5 =
            var14 * Js5ConfigGroup_.method_902(Js5ConfigGroup_.field_1125.field_1122) +
            this.#field_4.method_309(Js5Archive.field_1004)!.method_310(var14);
        this.#field_13 = [null, null, null, null, null, LocalisedText.field_2005[var2!.id]];
    }

    // 783 obf: bootstrap.bys._pu
    method_1892(): number {
        return this.#field_5;
    }

    // 783 obf: bootstrap.bys.list
    list(arg0: number): NPCType | null {
        let var1 = this.#field_8.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_4.getFile(
                Js5Archive.field_1004,
                Js5ConfigGroup_.method_903(arg0, Js5ConfigGroup_.field_1125.field_1122),
                Js5ConfigGroup_.method_904(arg0, Js5ConfigGroup_.field_1125.field_1122),
                Js5FetchPriority.field_393,
                Js5ConfigGroup_.field_1125.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new (NPCType as (new (arg0: number, arg1: NPCTypeList, arg2: unknown[]) => NPCType) & typeof NPCType)(
                arg0,
                this,
                this.#field_13.slice(0)
            );
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            var1.postDecode();
            this.#field_8.put(var1, 1, arg0);
        }
        return var1;
    }

    // 783 obf: bootstrap.bys._pr
    method_1835() {
        return this.#field_3;
    }

    // 783 obf: bootstrap.bys._qs
    method_1893(arg0: unknown): void {
        this.#field_3 = arg0;
    }

    // 783 obf: bootstrap.bys._qu
    method_1844(): typeof Js5ResourceProvider {
        return this.#field_4;
    }

    // 783 obf: bootstrap.bys._pw
    method_1838() {
        return this.#field_6;
    }

    // 783 obf: bootstrap.bys._pz
    method_1837() {
        return this.#field_7;
    }

    // 783 obf: bootstrap.bys._vkr
    method_1840() {
        return this.#field_9;
    }

    // 783 obf: bootstrap.bys._vkt
    method_1841() {
        return this.#field_10;
    }

    // 783 obf: bootstrap.bys._vkv
    method_1843() {
        return this.#field_11;
    }

    // 783 obf: bootstrap.bys._vkx
    method_1842() {
        return this.#field_12;
    }

    // 783 obf: bootstrap.bys._vkz
    method_1836() {
        return this.#field_1;
    }

    // 783 obf: bootstrap.bys._re
    method_1894(): void {
        this.#field_8.method_388();
        this.#field_9.method_388();
        this.#field_10.method_388();
        this.#field_11.method_388();
        this.#field_12.method_388();
    }

    // 783 obf: bootstrap.bys._rf
    method_1895(arg0: number): void {
        this.#field_8.method_434(arg0);
        this.#field_9.method_434(arg0);
        this.#field_10.method_434(arg0);
        this.#field_11.method_434(arg0);
        this.#field_12.method_434(arg0);
    }
}
