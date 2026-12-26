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

// 789 obf: bootstrap.bpk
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

    // 789 obf: bootstrap.bpk.<init>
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
            throw new Error('452 ');
        }

        this.#field_5 = null;

        this.#field_10 = new LRUCache<LocType>({ cacheSize: 2048 });

        this.#field_11 = new LRUCache<{
            // 789 obf: bootstrap._nj
            renderModel: ModelRT7;
        }>({
            cacheSize: 1e3,

            // 789 obf: bootstrap.bpk._qb
            method_586(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_166();
            },

            // 789 obf: bootstrap.bpk._qc
            method_585(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_167();
            }
        });

        this.#field_12 = new LRUCache<BuildModelMain>({ cacheSize: 100 });

        const var3: {
            // 789 obf: bootstrap.id
            id: number;
        } | null = arg0.field_1269 as {
            // 789 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_4 = arg0.field_2949;
        this.#field_5 = arg0.js5ResourceProvider;
        this.#field_7 = arg0.field_1523;
        this.#field_8 = arg0.field_2225;
        const var14 = this.#field_5.method_131(Js5Archive.field_283)!.method_1162();
        this.#field_6 =
            var14 * Js5ConfigGroup_.method_244(Js5ConfigGroup_.field_485.field_486) +
            this.#field_5.method_131(Js5Archive.field_283)!.method_132(var14);
        this.#field_13 = [null, null, null, null, null, LocalisedText.field_2891[var3!.id]];
    }

    // 789 obf: bootstrap.bpk._pu
    method_2435(): number {
        return this.#field_6;
    }

    // 789 obf: bootstrap.bpk._pw
    method_1868() {
        return this.#field_8;
    }

    // 789 obf: bootstrap.bpk.list
    list(arg0: number): LocType | null {
        let var1 = this.#field_10.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_5!.getFile(
                Js5Archive.field_283,
                Js5ConfigGroup_.method_245(arg0, Js5ConfigGroup_.field_485.field_486),
                Js5ConfigGroup_.method_246(arg0, Js5ConfigGroup_.field_485.field_486),
                Js5FetchPriority.field_210,
                Js5ConfigGroup_.field_485.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new LocType(arg0, this, this.#field_13.slice(0));
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            var1.postDecode();
            if (var1.field_3148) {
                var1.field_3143 = 0;
                var1.field_3144 = false;
            }
            if (!this.#field_4 && var1.members) {
                (var1 as { field_3117: { length: number } }).field_3117.length = 0;
                var1.field_3119 = null;
            }
            this.#field_10.put(var1, 1, arg0);
        }
        return var1;
    }

    // 789 obf: bootstrap.bpk._qq
    method_2198(arg0: unknown): void {
        this.#field_4 = arg0;
        this.method_2065();
    }

    // 789 obf: bootstrap.bpk._ps
    method_2436() {
        return this.#field_4;
    }

    // 789 obf: bootstrap.bpk._qr
    method_1591(): typeof Js5ResourceProvider | null {
        return this.#field_5;
    }

    // 789 obf: bootstrap.bpk._pv
    method_1869() {
        return this.#field_7;
    }

    // 789 obf: bootstrap.bpk._qt
    method_2695() {
        return this.#field_11;
    }

    // 789 obf: bootstrap.bpk._qu
    method_2696() {
        return this.#field_12;
    }

    // 789 obf: bootstrap.bpk._ra
    method_3747(arg0: number): void {
        const globals: typeof globalThis & { buildingCount?: number } = globalThis;
        globals.buildingCount = arg0;
    }

    // 789 obf: bootstrap.bpk._rb
    method_2065(): void {
        this.#field_10.method_444();
        this.#field_11.method_444();
        this.#field_12.method_444();
    }

    // 789 obf: bootstrap.bpk._rc
    method_2066(arg0: number): void {
        this.#field_10.method_588(arg0);
        this.#field_11.method_588(arg0);
        this.#field_12.method_588(arg0);
    }
}
