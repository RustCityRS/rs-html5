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

// 822 obf: bootstrap.biw
// 822 obf: bootstrap.biw.a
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

    // 822 obf: bootstrap.biw.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._qg
        field_1364: unknown;
        // 822 obf: bootstrap._qk
        field_1309: unknown;
        // 822 obf: bootstrap._qm
        field_2966: boolean;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 822 obf: bootstrap._ir
        field_1488: typeof ConfigProvider;
        // 822 obf: bootstrap._qo
        field_2967: unknown;
    }) {
        if (arg0.field_1364 === undefined || arg0.field_1309 === undefined || arg0.field_2966 === undefined || arg0.js5ResourceProvider === null || arg0.field_1488 === undefined || arg0.field_2967 === undefined) {
            throw new Error('1637 ');
        }

        this.#field_8 = new LRUCache<NPCType>({ cacheSize: 64 });

        this.#field_9 = new LRUCache<{
            // 822 obf: bootstrap._nk
            renderModel: ModelRT7;
        }>({
            cacheSize: 50,

            // 822 obf: bootstrap.biw._qd
            method_484(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_155();
            },

            // 822 obf: bootstrap.biw._qe
            method_483(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_156();
            }
        });

        this.#field_10 = new LRUCache<BuildNPCMain>({ cacheSize: 100 });

        this.#field_11 = new LRUCache<ModelRT7>({
            cacheSize: 5,

            // 822 obf: bootstrap.biw._qd
            method_484(arg0: ModelRT7): void {
                arg0.method_155();
            },

            // 822 obf: bootstrap.biw._qe
            method_483(arg0: ModelRT7): void {
                arg0.method_156();
            }
        });

        this.#field_12 = new LRUCache<Model>({ cacheSize: 5 });

        this.#field_1 = arg0.field_1364;
        const var2: {
            // 822 obf: bootstrap.id
            id: number;
        } | null = arg0.field_1309 as {
            // 822 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_3 = arg0.field_2966;
        this.#field_4 = arg0.js5ResourceProvider;
        this.#field_6 = arg0.field_1488;
        this.#field_7 = arg0.field_2967;
        const var14 = this.#field_4.method_146(Js5Archive.field_576)!.method_1286();
        this.#field_5 =
            var14 * Js5ConfigGroup_.method_543(Js5ConfigGroup_.field_623.field_620) +
            this.#field_4.method_146(Js5Archive.field_576)!.method_147(var14);
        this.#field_13 = [null, null, null, null, null, LocalisedText.field_2489[var2!.id]];
    }

    // 822 obf: bootstrap.biw._pv
    method_2454(): number {
        return this.#field_5;
    }

    // 822 obf: bootstrap.biw.list
    list(arg0: number): NPCType | null {
        let var1 = this.#field_8.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_4.getFile(
                Js5Archive.field_576,
                Js5ConfigGroup_.method_544(arg0, Js5ConfigGroup_.field_623.field_620),
                Js5ConfigGroup_.method_545(arg0, Js5ConfigGroup_.field_623.field_620),
                Js5FetchPriority.field_191,
                Js5ConfigGroup_.field_623.priority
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

    // 822 obf: bootstrap.biw._pu
    method_2413() {
        return this.#field_3;
    }

    // 822 obf: bootstrap.biw._qu
    method_2455(arg0: unknown): void {
        this.#field_3 = arg0;
    }

    // 822 obf: bootstrap.biw._qv
    method_1107(): typeof Js5ResourceProvider {
        return this.#field_4;
    }

    // 822 obf: bootstrap.biw._pw
    method_2416() {
        return this.#field_6;
    }

    // 822 obf: bootstrap.biw._qa
    method_2415() {
        return this.#field_7;
    }

    // 822 obf: bootstrap.biw._woq
    method_2418() {
        return this.#field_9;
    }

    // 822 obf: bootstrap.biw._wor
    method_2419() {
        return this.#field_10;
    }

    // 822 obf: bootstrap.biw._wot
    method_2421() {
        return this.#field_11;
    }

    // 822 obf: bootstrap.biw._wou
    method_2420() {
        return this.#field_12;
    }

    // 822 obf: bootstrap.biw._wov
    method_2414() {
        return this.#field_1;
    }

    // 822 obf: bootstrap.biw._rg
    method_2456(): void {
        this.#field_8.method_33();
        this.#field_9.method_33();
        this.#field_10.method_33();
        this.#field_11.method_33();
        this.#field_12.method_33();
    }

    // 822 obf: bootstrap.biw._rh
    method_2457(arg0: number): void {
        this.#field_8.method_486(arg0);
        this.#field_9.method_486(arg0);
        this.#field_10.method_486(arg0);
        this.#field_11.method_486(arg0);
        this.#field_12.method_486(arg0);
    }
}
