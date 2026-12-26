import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { BuildModelMain, BuildModelMainResult } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { LocType } from './LocType';

// 854 obf: bootstrap.cbe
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

    // 854 obf: bootstrap.cbe.<init>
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
            throw new Error('1004 ');
        }

        this.#field_5 = null;

        this.#field_10 = new LRUCache<LocType>({ cacheSize: 2048 });

        this.#field_11 = new LRUCache<BuildModelMainResult>({
            cacheSize: 1e3,

            // 854 obf: bootstrap.cbe._qq
            method_521(arg0: BuildModelMainResult): void {
                arg0.renderModel.method_129();
            },

            // 854 obf: bootstrap.cbe._qr
            method_520(arg0: BuildModelMainResult): void {
                arg0.renderModel.method_128();
            }
        });

        this.#field_12 = new LRUCache<BuildModelMain>({ cacheSize: 100 });

        const var3: {
            // 854 obf: bootstrap.id
            id: number;
        } | null = arg0.field_1337 as {
            // 854 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_4 = arg0.field_2244;
        this.#field_5 = arg0.js5ResourceProvider;
        this.#field_7 = arg0.field_1662;
        this.#field_8 = arg0.field_2245;
        const var14 = this.#field_5.method_403(Js5Archive.field_660)!.method_1007();
        this.#field_6 =
            var14 * Js5ConfigGroup_.method_525(Js5ConfigGroup_.field_592.field_593) +
            this.#field_5.method_403(Js5Archive.field_660)!.method_404(var14);
        this.#field_13 = [null, null, null, null, null, LocalisedText.field_2144[var3!.id]];
    }

    // 854 obf: bootstrap.cbe._qj
    method_2069(): number {
        return this.#field_6;
    }

    // 854 obf: bootstrap.cbe._qm
    method_2019() {
        return this.#field_8;
    }

    // 854 obf: bootstrap.cbe.list
    list(arg0: number): LocType | null {
        let var1 = this.#field_10.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_5!.getFile(
                Js5Archive.field_660,
                Js5ConfigGroup_.method_526(arg0, Js5ConfigGroup_.field_592.field_593),
                Js5ConfigGroup_.method_527(arg0, Js5ConfigGroup_.field_592.field_593),
                Js5FetchPriority.field_463,
                Js5ConfigGroup_.field_592.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new LocType(arg0, this, this.#field_13.slice(0));
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            var1.postDecode();
            if (var1.breakroutefinding) {
                var1.blockwalk = 0;
                var1.field_3913 = false;
            }
            if (!this.#field_4 && var1.members) {
                (var1 as { field_2208: { length: number } }).field_2208.length = 0;
                var1.quest = null;
            }
            this.#field_10.put(var1, 1, arg0);
        }
        return var1;
    }

    // 854 obf: bootstrap.cbe._rf
    method_2070(arg0: unknown): void {
        this.#field_4 = arg0;
        this.method_2071();
    }

    // 854 obf: bootstrap.cbe._qh
    method_2017() {
        return this.#field_4;
    }

    // 854 obf: bootstrap.cbe._rg
    method_2026(): typeof Js5ResourceProvider | null {
        return this.#field_5;
    }

    // 854 obf: bootstrap.cbe._ql
    method_2020() {
        return this.#field_7;
    }

    // 854 obf: bootstrap.cbe._rh
    method_3778() {
        return this.#field_11;
    }

    // 854 obf: bootstrap.cbe._rj
    method_3779() {
        return this.#field_12;
    }

    // 854 obf: bootstrap.cbe._rk
    method_3784(arg0: number): void {
        const globals: typeof globalThis & { buildingCount?: number } = globalThis;
        globals.buildingCount = arg0;
    }

    // 854 obf: bootstrap.cbe._rm
    method_2071(): void {
        this.#field_10.method_64();
        this.#field_11.method_64();
        this.#field_12.method_64();
    }

    // 854 obf: bootstrap.cbe._ro
    method_2072(arg0: number): void {
        this.#field_10.method_523(arg0);
        this.#field_11.method_523(arg0);
        this.#field_12.method_523(arg0);
    }
}
