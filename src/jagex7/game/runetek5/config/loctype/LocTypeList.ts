import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import type { BuildModelMain } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { LocType } from './LocType';

// 780 obf: bootstrap.boh
export class LocTypeList {
    #field_4: unknown;

    readonly #field_5: typeof Js5ResourceProvider | null;

    readonly #field_6;

    readonly #field_7;

    readonly #field_8;

    readonly #field_10;

    readonly #field_11;

    readonly #field_12;

    readonly #field_13;

    // 780 obf: bootstrap.boh.<init>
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
            throw new Error('638 ');
        }

        this.#field_5 = null;

        this.#field_10 = new LRUCache<LocType>({ cacheSize: 2048 });

        this.#field_11 = new LRUCache<{
            // 780 obf: bootstrap._mz
            renderModel: ModelRT7;
        }>({
            cacheSize: 1e3,

            // 780 obf: bootstrap.boh._qd
            method_527(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_574();
            },

            // 780 obf: bootstrap.boh._qe
            method_526(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_582();
            }
        });

        this.#field_12 = new LRUCache<BuildModelMain>({ cacheSize: 100 });

        const var3: {
            // 780 obf: bootstrap.id
            id: number;
        } | null = arg0.field_729 as {
            // 780 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_4 = arg0.field_2651;
        this.#field_5 = arg0.js5ResourceProvider;
        this.#field_7 = arg0.field_1427;
        this.#field_8 = arg0.field_2652;
        const var14 = this.#field_5.method_537(Js5Archive.field_882)!.method_490();
        this.#field_6 =
            var14 * Js5ConfigGroup_.method_165(Js5ConfigGroup_.field_332.field_333) +
            this.#field_5.method_537(Js5Archive.field_882)!.method_492(var14);
        this.#field_13 = [null, null, null, null, null, LocalisedText.field_2485[var3!.id]];
    }

    // 780 obf: bootstrap.boh._pv
    method_1806(): number {
        return this.#field_6;
    }

    // 780 obf: bootstrap.boh._pz
    method_1919() {
        return this.#field_8;
    }

    // 780 obf: bootstrap.boh.list
    list(arg0: number): LocType | null {
        let var1 = this.#field_10.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_5!.getFile(
                Js5Archive.field_882,
                Js5ConfigGroup_.method_166(arg0, Js5ConfigGroup_.field_332.field_333),
                Js5ConfigGroup_.method_167(arg0, Js5ConfigGroup_.field_332.field_333),
                Js5FetchPriority.field_574,
                Js5ConfigGroup_.field_332.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new LocType(arg0, this, this.#field_13.slice(0));
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            var1.postDecode();
            if (var1.field_2623) {
                var1.field_2619 = 0;
                var1.field_2620 = false;
            }
            if (!this.#field_4 && var1.members) {
                (var1 as { field_2589: { length: number } }).field_2589.length = 0;
                var1.field_2592 = null;
            }
            this.#field_10.put(var1, 1, arg0);
        }
        return var1;
    }

    // 780 obf: bootstrap.boh._qs
    method_1982(arg0: unknown): void {
        this.#field_4 = arg0;
        this.method_1807();
    }

    // 780 obf: bootstrap.boh._pu
    method_1918() {
        return this.#field_4;
    }

    // 780 obf: bootstrap.boh._qt
    method_1983(): typeof Js5ResourceProvider | null {
        return this.#field_5;
    }

    // 780 obf: bootstrap.boh._pw
    method_1920() {
        return this.#field_7;
    }

    // 780 obf: bootstrap.boh._qv
    method_1922() {
        return this.#field_11;
    }

    // 780 obf: bootstrap.boh._ra
    method_1923() {
        return this.#field_12;
    }

    // 780 obf: bootstrap.boh._rb
    method_1984(arg0: number): void {
        const globals: typeof globalThis & { buildingCount?: number } = globalThis;
        globals.buildingCount = arg0;
    }

    // 780 obf: bootstrap.boh._rd
    method_1807(): void {
        this.#field_10.method_179();
        this.#field_11.method_179();
        this.#field_12.method_179();
    }

    // 780 obf: bootstrap.boh._re
    method_1808(arg0: number): void {
        this.#field_10.method_529(arg0);
        this.#field_11.method_529(arg0);
        this.#field_12.method_529(arg0);
    }
}
