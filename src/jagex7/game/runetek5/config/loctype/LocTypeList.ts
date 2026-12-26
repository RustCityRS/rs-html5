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

// 783 obf: bootstrap.btz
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

    // 783 obf: bootstrap.btz.<init>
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
            throw new Error('914 ');
        }

        this.#field_5 = null;

        this.#field_10 = new LRUCache<LocType>({ cacheSize: 2048 });

        this.#field_11 = new LRUCache<{
            // 783 obf: bootstrap._nj
            renderModel: ModelRT7;
        }>({
            cacheSize: 1e3,

            // 783 obf: bootstrap.btz._qc
            method_432(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_65();
            },

            // 783 obf: bootstrap.btz._qd
            method_431(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_66();
            }
        });

        this.#field_12 = new LRUCache<BuildModelMain>({ cacheSize: 100 });

        const var3: {
            // 783 obf: bootstrap.id
            id: number;
        } | null = arg0.field_604 as {
            // 783 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_4 = arg0.field_2051;
        this.#field_5 = arg0.js5ResourceProvider;
        this.#field_7 = arg0.field_2052;
        this.#field_8 = arg0.field_2053;
        const var14 = this.#field_5.method_309(Js5Archive.field_1002)!.method_553();
        this.#field_6 =
            var14 * Js5ConfigGroup_.method_902(Js5ConfigGroup_.field_1121.field_1122) +
            this.#field_5.method_309(Js5Archive.field_1002)!.method_310(var14);
        this.#field_13 = [null, null, null, null, null, LocalisedText.field_2005[var3!.id]];
    }

    // 783 obf: bootstrap.btz._pu
    method_1892(): number {
        return this.#field_6;
    }

    // 783 obf: bootstrap.btz._pz
    method_1837() {
        return this.#field_8;
    }

    // 783 obf: bootstrap.btz.list
    list(arg0: number): LocType | null {
        let var1 = this.#field_10.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_5!.getFile(
                Js5Archive.field_1002,
                Js5ConfigGroup_.method_903(arg0, Js5ConfigGroup_.field_1121.field_1122),
                Js5ConfigGroup_.method_904(arg0, Js5ConfigGroup_.field_1121.field_1122),
                Js5FetchPriority.field_393,
                Js5ConfigGroup_.field_1121.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new LocType(arg0, this, this.#field_13.slice(0));
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            var1.postDecode();
            if (var1.field_3811) {
                var1.field_3807 = 0;
                var1.field_3808 = false;
            }
            if (!this.#field_4 && var1.members) {
                (var1 as { field_1824: { length: number } }).field_1824.length = 0;
                var1.field_1827 = null;
            }
            this.#field_10.put(var1, 1, arg0);
        }
        return var1;
    }

    // 783 obf: bootstrap.btz._qs
    method_1893(arg0: unknown): void {
        this.#field_4 = arg0;
        this.method_1894();
    }

    // 783 obf: bootstrap.btz._pr
    method_1835() {
        return this.#field_4;
    }

    // 783 obf: bootstrap.btz._qu
    method_1844(): typeof Js5ResourceProvider | null {
        return this.#field_5;
    }

    // 783 obf: bootstrap.btz._pw
    method_1838() {
        return this.#field_7;
    }

    // 783 obf: bootstrap.btz._ra
    method_3731() {
        return this.#field_11;
    }

    // 783 obf: bootstrap.btz._rb
    method_3732() {
        return this.#field_12;
    }

    // 783 obf: bootstrap.btz._rc
    method_3737(arg0: number): void {
        const globals: typeof globalThis & { buildingCount?: number } = globalThis;
        globals.buildingCount = arg0;
    }

    // 783 obf: bootstrap.btz._re
    method_1894(): void {
        this.#field_10.method_388();
        this.#field_11.method_388();
        this.#field_12.method_388();
    }

    // 783 obf: bootstrap.btz._rf
    method_1895(arg0: number): void {
        this.#field_10.method_434(arg0);
        this.#field_11.method_434(arg0);
        this.#field_12.method_434(arg0);
    }
}
