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

// 822 obf: bootstrap.bbw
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

    // 822 obf: bootstrap.bbw.<init>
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
            throw new Error('747 ');
        }

        this.#field_5 = null;

        this.#field_10 = new LRUCache<LocType>({ cacheSize: 2048 });

        this.#field_11 = new LRUCache<{
            // 822 obf: bootstrap._nk
            renderModel: ModelRT7;
        }>({
            cacheSize: 1e3,

            // 822 obf: bootstrap.bbw._qd
            method_484(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_155();
            },

            // 822 obf: bootstrap.bbw._qe
            method_483(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_156();
            }
        });

        this.#field_12 = new LRUCache<BuildModelMain>({ cacheSize: 100 });

        const var3: {
            // 822 obf: bootstrap.id
            id: number;
        } | null = arg0.field_1309 as {
            // 822 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_4 = arg0.field_2966;
        this.#field_5 = arg0.js5ResourceProvider;
        this.#field_7 = arg0.field_1488;
        this.#field_8 = arg0.field_2967;
        const var14 = this.#field_5.method_146(Js5Archive.field_574)!.method_1286();
        this.#field_6 =
            var14 * Js5ConfigGroup_.method_543(Js5ConfigGroup_.field_619.field_620) +
            this.#field_5.method_146(Js5Archive.field_574)!.method_147(var14);
        this.#field_13 = [null, null, null, null, null, LocalisedText.field_2489[var3!.id]];
    }

    // 822 obf: bootstrap.bbw._pv
    method_2454(): number {
        return this.#field_6;
    }

    // 822 obf: bootstrap.bbw._qa
    method_2415() {
        return this.#field_8;
    }

    // 822 obf: bootstrap.bbw.list
    list(arg0: number): LocType | null {
        let var1 = this.#field_10.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_5!.getFile(
                Js5Archive.field_574,
                Js5ConfigGroup_.method_544(arg0, Js5ConfigGroup_.field_619.field_620),
                Js5ConfigGroup_.method_545(arg0, Js5ConfigGroup_.field_619.field_620),
                Js5FetchPriority.field_191,
                Js5ConfigGroup_.field_619.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new LocType(arg0, this, this.#field_13.slice(0));
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            var1.postDecode();
            if (var1.field_3576) {
                var1.field_3572 = 0;
                var1.field_3573 = false;
            }
            if (!this.#field_4 && var1.members) {
                (var1 as { field_2931: { length: number } }).field_2931.length = 0;
                var1.quest = null;
            }
            this.#field_10.put(var1, 1, arg0);
        }
        return var1;
    }

    // 822 obf: bootstrap.bbw._qu
    method_2455(arg0: unknown): void {
        this.#field_4 = arg0;
        this.method_2456();
    }

    // 822 obf: bootstrap.bbw._pu
    method_2413() {
        return this.#field_4;
    }

    // 822 obf: bootstrap.bbw._qv
    method_1107(): typeof Js5ResourceProvider | null {
        return this.#field_5;
    }

    // 822 obf: bootstrap.bbw._pw
    method_2416() {
        return this.#field_7;
    }

    // 822 obf: bootstrap.bbw._ra
    method_3482() {
        return this.#field_11;
    }

    // 822 obf: bootstrap.bbw._rc
    method_3483() {
        return this.#field_12;
    }

    // 822 obf: bootstrap.bbw._re
    method_3490(arg0: number): void {
        const globals: typeof globalThis & { buildingCount?: number } = globalThis;
        globals.buildingCount = arg0;
    }

    // 822 obf: bootstrap.bbw._rg
    method_2456(): void {
        this.#field_10.method_33();
        this.#field_11.method_33();
        this.#field_12.method_33();
    }

    // 822 obf: bootstrap.bbw._rh
    method_2457(arg0: number): void {
        this.#field_10.method_486(arg0);
        this.#field_11.method_486(arg0);
        this.#field_12.method_486(arg0);
    }
}
