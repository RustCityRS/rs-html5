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

// 855 obf: bootstrap.bcr
// 855 obf: bootstrap.bcr.a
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

    // 855 obf: bootstrap.bcr.<init>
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
            throw new Error('1708 ');
        }

        this.#field_8 = new LRUCache<NPCType>({ cacheSize: 64 });

        this.#field_9 = new LRUCache<BuildModelMainResult>({
            cacheSize: 50,

            // 855 obf: bootstrap.bcr._qk
            method_452(arg0: BuildModelMainResult): void {
                arg0.renderModel.method_90();
            },

            // 855 obf: bootstrap.bcr._ql
            method_451(arg0: BuildModelMainResult): void {
                arg0.renderModel.method_91();
            }
        });

        this.#field_10 = new LRUCache<BuildNPCMain>({ cacheSize: 100 });

        this.#field_11 = new LRUCache<ModelRT7>({
            cacheSize: 5,

            // 855 obf: bootstrap.bcr._qk
            method_452(arg0: ModelRT7): void {
                arg0.method_90();
            },

            // 855 obf: bootstrap.bcr._ql
            method_451(arg0: ModelRT7): void {
                arg0.method_91();
            }
        });

        this.#field_12 = new LRUCache<Model>({ cacheSize: 5 });

        this.#field_1 = arg0.field_1722;
        const var2: {
            // 855 obf: bootstrap.id
            id: number;
        } | null = arg0.field_1849 as {
            // 855 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_3 = arg0.field_2305;
        this.#field_4 = arg0.js5ResourceProvider;
        this.#field_6 = arg0.field_1634;
        this.#field_7 = arg0.field_2306;
        const var14 = this.#field_4.method_155(Js5Archive.field_401)!.method_1591();
        this.#field_5 =
            var14 * Js5ConfigGroup_.method_169(Js5ConfigGroup_.field_339.field_336) +
            this.#field_4.method_155(Js5Archive.field_401)!.method_156(var14);
        this.#field_13 = [null, null, null, null, null, LocalisedText.field_1264[var2!.id]];
    }

    // 855 obf: bootstrap.bcr._qd
    method_1357(): number {
        return this.#field_5;
    }

    // 855 obf: bootstrap.bcr.list
    list(arg0: number): NPCType | null {
        let var1 = this.#field_8.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_4.getFile(
                Js5Archive.field_401,
                Js5ConfigGroup_.method_170(arg0, Js5ConfigGroup_.field_339.field_336),
                Js5ConfigGroup_.method_171(arg0, Js5ConfigGroup_.field_339.field_336),
                Js5FetchPriority.field_324,
                Js5ConfigGroup_.field_339.priority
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

    // 855 obf: bootstrap.bcr._qb
    method_1975() {
        return this.#field_3;
    }

    // 855 obf: bootstrap.bcr._ra
    method_2004(arg0: unknown): void {
        this.#field_3 = arg0;
    }

    // 855 obf: bootstrap.bcr._rc
    method_247(): typeof Js5ResourceProvider {
        return this.#field_4;
    }

    // 855 obf: bootstrap.bcr._qe
    method_1977() {
        return this.#field_6;
    }

    // 855 obf: bootstrap.bcr._qg
    method_1976() {
        return this.#field_7;
    }

    // 855 obf: bootstrap.bcr._xdq
    method_3371() {
        return this.#field_9;
    }

    // 855 obf: bootstrap.bcr._xdr
    method_3372() {
        return this.#field_10;
    }

    // 855 obf: bootstrap.bcr._xdt
    method_3374() {
        return this.#field_11;
    }

    // 855 obf: bootstrap.bcr._xdu
    method_3373() {
        return this.#field_12;
    }

    // 855 obf: bootstrap.bcr._xdw
    method_3370() {
        return this.#field_1;
    }

    // 855 obf: bootstrap.bcr._rh
    method_456(): void {
        this.#field_8.method_380();
        this.#field_9.method_380();
        this.#field_10.method_380();
        this.#field_11.method_380();
        this.#field_12.method_380();
    }

    // 855 obf: bootstrap.bcr._rj
    method_457(arg0: number): void {
        this.#field_8.method_454(arg0);
        this.#field_9.method_454(arg0);
        this.#field_10.method_454(arg0);
        this.#field_11.method_454(arg0);
        this.#field_12.method_454(arg0);
    }
}
