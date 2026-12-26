import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Model } from '../../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import type { BuildModelMainResult } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import type { BuildNPCMain } from '../../assetbuilder/jobs/buildnpc/BuildNPCMain';
import type { Js5Index } from '../../../../js5/index/Js5Index';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { NPCType } from './NPCType';

// 854 obf: bootstrap.bkh
// 854 obf: bootstrap.bkh.a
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

    // 854 obf: bootstrap.bkh.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._qt
        field_1177: unknown;
        // 854 obf: bootstrap._qu
        field_1337: unknown;
        // 854 obf: bootstrap._qv
        field_2244: boolean;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 854 obf: bootstrap._iv
        field_1662: typeof ConfigProvider;
        // 854 obf: bootstrap._ra
        field_2245: unknown;
    }) {
        if (arg0.field_1177 === undefined || arg0.field_1337 === undefined || arg0.field_2244 === undefined || arg0.js5ResourceProvider === null || arg0.field_1662 === undefined || arg0.field_2245 === undefined) {
            throw new Error('1917 ');
        }

        this.#field_8 = new LRUCache<NPCType>({ cacheSize: 64 });

        this.#field_9 = new LRUCache<BuildModelMainResult>({
            cacheSize: 50,

            // 854 obf: bootstrap.bkh._qq
            method_521(arg0: BuildModelMainResult): void {
                arg0.renderModel.method_129();
            },

            // 854 obf: bootstrap.bkh._qr
            method_520(arg0: BuildModelMainResult): void {
                arg0.renderModel.method_128();
            }
        });

        this.#field_10 = new LRUCache<BuildNPCMain>({ cacheSize: 100 });

        this.#field_11 = new LRUCache<ModelRT7>({
            cacheSize: 5,

            // 854 obf: bootstrap.bkh._qq
            method_521(arg0: ModelRT7): void {
                arg0.method_129();
            },

            // 854 obf: bootstrap.bkh._qr
            method_520(arg0: ModelRT7): void {
                arg0.method_128();
            }
        });

        this.#field_12 = new LRUCache<Model>({ cacheSize: 5 });

        this.#field_1 = arg0.field_1177;
        const var2: {
            // 854 obf: bootstrap.id
            id: number;
        } | null = arg0.field_1337 as {
            // 854 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_3 = arg0.field_2244;
        this.#field_4 = arg0.js5ResourceProvider;
        this.#field_6 = arg0.field_1662;
        this.#field_7 = arg0.field_2245;
        const var14 = this.#field_4.method_403(Js5Archive.field_662)!.method_1007();
        this.#field_5 =
            var14 * Js5ConfigGroup_.method_525(Js5ConfigGroup_.field_596.field_593) +
            this.#field_4.method_403(Js5Archive.field_662)!.method_404(var14);
        this.#field_13 = [null, null, null, null, null, LocalisedText.field_2144[var2!.id]];
    }

    // 854 obf: bootstrap.bkh._qj
    method_2069(): number {
        return this.#field_5;
    }

    // 854 obf: bootstrap.bkh.list
    list(arg0: number): NPCType | null {
        let var1 = this.#field_8.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_4.getFile(
                Js5Archive.field_662,
                Js5ConfigGroup_.method_526(arg0, Js5ConfigGroup_.field_596.field_593),
                Js5ConfigGroup_.method_527(arg0, Js5ConfigGroup_.field_596.field_593),
                Js5FetchPriority.field_463,
                Js5ConfigGroup_.field_596.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new NPCType(arg0, this, this.#field_13.slice(0));
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            var1.postDecode();
            this.#field_8.put(var1, 1, arg0);
        }
        return var1;
    }

    // 854 obf: bootstrap.bkh._qh
    method_2017() {
        return this.#field_3;
    }

    // 854 obf: bootstrap.bkh._rf
    method_2070(arg0: unknown): void {
        this.#field_3 = arg0;
    }

    // 854 obf: bootstrap.bkh._rg
    method_2026(): typeof Js5ResourceProvider {
        return this.#field_4;
    }

    // 854 obf: bootstrap.bkh._ql
    method_2020() {
        return this.#field_6;
    }

    // 854 obf: bootstrap.bkh._qm
    method_2019() {
        return this.#field_7;
    }

    // 854 obf: bootstrap.bkh._xdv
    method_2022() {
        return this.#field_9;
    }

    // 854 obf: bootstrap.bkh._xdw
    method_2023() {
        return this.#field_10;
    }

    // 854 obf: bootstrap.bkh._xdx
    method_2025() {
        return this.#field_11;
    }

    // 854 obf: bootstrap.bkh._xdz
    method_2024() {
        return this.#field_12;
    }

    // 854 obf: bootstrap.bkh._xea
    method_2018() {
        return this.#field_1;
    }

    // 854 obf: bootstrap.bkh._rm
    method_2071(): void {
        this.#field_8.method_64();
        this.#field_9.method_64();
        this.#field_10.method_64();
        this.#field_11.method_64();
        this.#field_12.method_64();
    }

    // 854 obf: bootstrap.bkh._ro
    method_2072(arg0: number): void {
        this.#field_8.method_523(arg0);
        this.#field_9.method_523(arg0);
        this.#field_10.method_523(arg0);
        this.#field_11.method_523(arg0);
        this.#field_12.method_523(arg0);
    }
}
