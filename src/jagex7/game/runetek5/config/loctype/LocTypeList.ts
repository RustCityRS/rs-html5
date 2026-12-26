import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { BuildModelMain, BuildModelMainResult } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { LocType } from './LocType';

// 855 obf: bootstrap.ccw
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

    // 855 obf: bootstrap.ccw.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._qm
        field_1722: unknown;
        // 855 obf: bootstrap._qo
        field_1849: unknown;
        // 855 obf: bootstrap._qq
        field_2305: boolean;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;
        // 855 obf: bootstrap._qs
        field_2306: unknown;
    }) {
        if (arg0.field_1722 === undefined || arg0.field_1849 === undefined || arg0.field_2305 === undefined || arg0.js5ResourceProvider === null || arg0.field_1634 === undefined || arg0.field_2306 === undefined) {
            throw new Error('795 ');
        }

        this.#field_5 = null;

        this.#field_10 = new LRUCache<LocType>({ cacheSize: 2048 });

        this.#field_11 = new LRUCache<BuildModelMainResult>({
            cacheSize: 1e3,

            // 855 obf: bootstrap.ccw._qk
            method_452(arg0: BuildModelMainResult): void {
                arg0.renderModel.method_90();
            },

            // 855 obf: bootstrap.ccw._ql
            method_451(arg0: BuildModelMainResult): void {
                arg0.renderModel.method_91();
            }
        });

        this.#field_12 = new LRUCache<BuildModelMain>({ cacheSize: 100 });

        const var3: {
            // 855 obf: bootstrap.id
            id: number;
        } | null = arg0.field_1849 as {
            // 855 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_4 = arg0.field_2305;
        this.#field_5 = arg0.js5ResourceProvider;
        this.#field_7 = arg0.field_1634;
        this.#field_8 = arg0.field_2306;
        const var14 = this.#field_5.method_155(Js5Archive.field_399)!.method_1591();
        this.#field_6 =
            var14 * Js5ConfigGroup_.method_169(Js5ConfigGroup_.field_335.field_336) +
            this.#field_5.method_155(Js5Archive.field_399)!.method_156(var14);
        this.#field_13 = [null, null, null, null, null, LocalisedText.field_1264[var3!.id]];
    }

    // 855 obf: bootstrap.ccw._qd
    method_1357(): number {
        return this.#field_6;
    }

    // 855 obf: bootstrap.ccw._qg
    method_1976() {
        return this.#field_8;
    }

    // 855 obf: bootstrap.ccw.list
    list(arg0: number): LocType | null {
        let var1 = this.#field_10.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_5!.getFile(
                Js5Archive.field_399,
                Js5ConfigGroup_.method_170(arg0, Js5ConfigGroup_.field_335.field_336),
                Js5ConfigGroup_.method_171(arg0, Js5ConfigGroup_.field_335.field_336),
                Js5FetchPriority.field_324,
                Js5ConfigGroup_.field_335.priority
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
                var1.field_2277 = false;
            }
            if (!this.#field_4 && var1.members) {
                (var1 as { field_2259: { length: number } }).field_2259.length = 0;
                var1.quest = null;
            }
            this.#field_10.put(var1, 1, arg0);
        }
        return var1;
    }

    // 855 obf: bootstrap.ccw._ra
    method_2004(arg0: unknown): void {
        this.#field_4 = arg0;
        this.method_456();
    }

    // 855 obf: bootstrap.ccw._qb
    method_1975() {
        return this.#field_4;
    }

    // 855 obf: bootstrap.ccw._rc
    method_247(): typeof Js5ResourceProvider | null {
        return this.#field_5;
    }

    // 855 obf: bootstrap.ccw._qe
    method_1977() {
        return this.#field_7;
    }

    // 855 obf: bootstrap.ccw._re
    method_1979() {
        return this.#field_11;
    }

    // 855 obf: bootstrap.ccw._rf
    method_1980() {
        return this.#field_12;
    }

    // 855 obf: bootstrap.ccw._rg
    method_2005(arg0: number): void {
        const globals: typeof globalThis & { buildingCount?: number } = globalThis;
        globals.buildingCount = arg0;
    }

    // 855 obf: bootstrap.ccw._rh
    method_456(): void {
        this.#field_10.method_380();
        this.#field_11.method_380();
        this.#field_12.method_380();
    }

    // 855 obf: bootstrap.ccw._rj
    method_457(arg0: number): void {
        this.#field_10.method_454(arg0);
        this.#field_11.method_454(arg0);
        this.#field_12.method_454(arg0);
    }
}
