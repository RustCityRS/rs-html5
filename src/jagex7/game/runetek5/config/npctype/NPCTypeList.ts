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

// 780 obf: bootstrap.bfh
// 780 obf: bootstrap.bfh.a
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

    // 780 obf: bootstrap.bfh.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._qf
        field_766: unknown;
        // 780 obf: bootstrap._qg
        field_729: unknown;
        // 780 obf: bootstrap._qk
        field_2651: boolean;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 780 obf: bootstrap._ib
        field_1427: typeof ConfigProvider;
        // 780 obf: bootstrap._ql
        field_2652: unknown;
    }) {
        if (arg0.field_766 === undefined || arg0.field_729 === undefined || arg0.field_2651 === undefined || arg0.js5ResourceProvider === null || arg0.field_1427 === undefined || arg0.field_2652 === undefined) {
            throw new Error('1491 ');
        }

        this.#field_8 = new LRUCache<NPCType>({ cacheSize: 64 });

        this.#field_9 = new LRUCache<{
            // 780 obf: bootstrap._mz
            renderModel: ModelRT7;
        }>({
            cacheSize: 50,

            // 780 obf: bootstrap.bfh._qd
            method_527(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_574();
            },

            // 780 obf: bootstrap.bfh._qe
            method_526(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_582();
            }
        });

        this.#field_10 = new LRUCache<BuildNPCMain>({ cacheSize: 100 });

        this.#field_11 = new LRUCache<ModelRT7>({
            cacheSize: 5,

            // 780 obf: bootstrap.bfh._qd
            method_527(arg0: ModelRT7): void {
                arg0.method_574();
            },

            // 780 obf: bootstrap.bfh._qe
            method_526(arg0: ModelRT7): void {
                arg0.method_582();
            }
        });

        this.#field_12 = new LRUCache<Model>({ cacheSize: 5 });

        this.#field_1 = arg0.field_766;
        const var2: {
            // 780 obf: bootstrap.id
            id: number;
        } | null = arg0.field_729 as {
            // 780 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_3 = arg0.field_2651;
        this.#field_4 = arg0.js5ResourceProvider;
        this.#field_6 = arg0.field_1427;
        this.#field_7 = arg0.field_2652;
        const var14 = this.#field_4.method_537(Js5Archive.field_884)!.method_490();
        this.#field_5 =
            var14 * Js5ConfigGroup_.method_165(Js5ConfigGroup_.field_336.field_333) +
            this.#field_4.method_537(Js5Archive.field_884)!.method_492(var14);
        this.#field_13 = [null, null, null, null, null, LocalisedText.field_2485[var2!.id]];
    }

    // 780 obf: bootstrap.bfh._pv
    method_1806(): number {
        return this.#field_5;
    }

    // 780 obf: bootstrap.bfh.list
    list(arg0: number): NPCType | null {
        let var1 = this.#field_8.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_4.getFile(
                Js5Archive.field_884,
                Js5ConfigGroup_.method_166(arg0, Js5ConfigGroup_.field_336.field_333),
                Js5ConfigGroup_.method_167(arg0, Js5ConfigGroup_.field_336.field_333),
                Js5FetchPriority.field_574,
                Js5ConfigGroup_.field_336.priority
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

    // 780 obf: bootstrap.bfh._pu
    method_1918() {
        return this.#field_3;
    }

    // 780 obf: bootstrap.bfh._qs
    method_1982(arg0: unknown): void {
        this.#field_3 = arg0;
    }

    // 780 obf: bootstrap.bfh._qt
    method_1983(): typeof Js5ResourceProvider {
        return this.#field_4;
    }

    // 780 obf: bootstrap.bfh._pw
    method_1920() {
        return this.#field_6;
    }

    // 780 obf: bootstrap.bfh._pz
    method_1919() {
        return this.#field_7;
    }

    // 780 obf: bootstrap.bfh._vjm
    method_2167() {
        return this.#field_9;
    }

    // 780 obf: bootstrap.bfh._vjn
    method_2168() {
        return this.#field_10;
    }

    // 780 obf: bootstrap.bfh._vjo
    method_2170() {
        return this.#field_11;
    }

    // 780 obf: bootstrap.bfh._vjq
    method_2169() {
        return this.#field_12;
    }

    // 780 obf: bootstrap.bfh._vjs
    method_2166() {
        return this.#field_1;
    }

    // 780 obf: bootstrap.bfh._rd
    method_1807(): void {
        this.#field_8.method_179();
        this.#field_9.method_179();
        this.#field_10.method_179();
        this.#field_11.method_179();
        this.#field_12.method_179();
    }

    // 780 obf: bootstrap.bfh._re
    method_1808(arg0: number): void {
        this.#field_8.method_529(arg0);
        this.#field_9.method_529(arg0);
        this.#field_10.method_529(arg0);
        this.#field_11.method_529(arg0);
        this.#field_12.method_529(arg0);
    }
}
