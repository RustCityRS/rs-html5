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

// 789 obf: bootstrap.bya
// 789 obf: bootstrap.bya.a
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

    // 789 obf: bootstrap.bya.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._qd
        field_1294: unknown;
        // 789 obf: bootstrap._qf
        field_1269: unknown;
        // 789 obf: bootstrap._qh
        field_2949: boolean;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 789 obf: bootstrap._ih
        field_1523: typeof ConfigProvider;
        // 789 obf: bootstrap._qj
        field_2225: unknown;
    }) {
        if (arg0.field_1294 === undefined || arg0.field_1269 === undefined || arg0.field_2949 === undefined || arg0.js5ResourceProvider === null || arg0.field_1523 === undefined || arg0.field_2225 === undefined) {
            throw new Error('1317 ');
        }

        this.#field_8 = new LRUCache<NPCType>({ cacheSize: 64 });

        this.#field_9 = new LRUCache<{
            // 789 obf: bootstrap._nj
            renderModel: ModelRT7;
        }>({
            cacheSize: 50,

            // 789 obf: bootstrap.bya._qb
            method_586(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_166();
            },

            // 789 obf: bootstrap.bya._qc
            method_585(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_167();
            }
        });

        this.#field_10 = new LRUCache<BuildNPCMain>({ cacheSize: 100 });

        this.#field_11 = new LRUCache<ModelRT7>({
            cacheSize: 5,

            // 789 obf: bootstrap.bya._qb
            method_586(arg0: ModelRT7): void {
                arg0.method_166();
            },

            // 789 obf: bootstrap.bya._qc
            method_585(arg0: ModelRT7): void {
                arg0.method_167();
            }
        });

        this.#field_12 = new LRUCache<Model>({ cacheSize: 5 });

        this.#field_1 = arg0.field_1294;
        const var2: {
            // 789 obf: bootstrap.id
            id: number;
        } | null = arg0.field_1269 as {
            // 789 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_3 = arg0.field_2949;
        this.#field_4 = arg0.js5ResourceProvider;
        this.#field_6 = arg0.field_1523;
        this.#field_7 = arg0.field_2225;
        const var14 = this.#field_4.method_131(Js5Archive.field_285)!.method_1162();
        this.#field_5 =
            var14 * Js5ConfigGroup_.method_244(Js5ConfigGroup_.field_489.field_486) +
            this.#field_4.method_131(Js5Archive.field_285)!.method_132(var14);
        this.#field_13 = [null, null, null, null, null, LocalisedText.field_2891[var2!.id]];
    }

    // 789 obf: bootstrap.bya._pu
    method_2435(): number {
        return this.#field_5;
    }

    // 789 obf: bootstrap.bya.list
    list(arg0: number): NPCType | null {
        let var1 = this.#field_8.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_4.getFile(
                Js5Archive.field_285,
                Js5ConfigGroup_.method_245(arg0, Js5ConfigGroup_.field_489.field_486),
                Js5ConfigGroup_.method_246(arg0, Js5ConfigGroup_.field_489.field_486),
                Js5FetchPriority.field_210,
                Js5ConfigGroup_.field_489.priority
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

    // 789 obf: bootstrap.bya._ps
    method_2436() {
        return this.#field_3;
    }

    // 789 obf: bootstrap.bya._qq
    method_2198(arg0: unknown): void {
        this.#field_3 = arg0;
    }

    // 789 obf: bootstrap.bya._qr
    method_1591(): typeof Js5ResourceProvider {
        return this.#field_4;
    }

    // 789 obf: bootstrap.bya._pv
    method_1869() {
        return this.#field_6;
    }

    // 789 obf: bootstrap.bya._pw
    method_1868() {
        return this.#field_7;
    }

    // 789 obf: bootstrap.bya._vyh
    method_3638() {
        return this.#field_9;
    }

    // 789 obf: bootstrap.bya._vyj
    method_3639() {
        return this.#field_10;
    }

    // 789 obf: bootstrap.bya._vyk
    method_3641() {
        return this.#field_11;
    }

    // 789 obf: bootstrap.bya._vyl
    method_3640() {
        return this.#field_12;
    }

    // 789 obf: bootstrap.bya._vym
    method_3637() {
        return this.#field_1;
    }

    // 789 obf: bootstrap.bya._rb
    method_2065(): void {
        this.#field_8.method_444();
        this.#field_9.method_444();
        this.#field_10.method_444();
        this.#field_11.method_444();
        this.#field_12.method_444();
    }

    // 789 obf: bootstrap.bya._rc
    method_2066(arg0: number): void {
        this.#field_8.method_588(arg0);
        this.#field_9.method_588(arg0);
        this.#field_10.method_588(arg0);
        this.#field_11.method_588(arg0);
        this.#field_12.method_588(arg0);
    }
}
