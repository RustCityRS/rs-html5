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

// 831 obf: bootstrap.bus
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

    // 831 obf: bootstrap.bus.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._qu
        field_1611: unknown;
        // 831 obf: bootstrap._qv
        field_1551: unknown;
        // 831 obf: bootstrap._ra
        field_3139: boolean;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 831 obf: bootstrap._il
        field_1946: typeof ConfigProvider;
        // 831 obf: bootstrap._rc
        field_2470: unknown;
    }) {
        if (arg0.field_1611 === undefined || arg0.field_1551 === undefined || arg0.field_3139 === undefined || arg0.js5ResourceProvider === null || arg0.field_1946 === undefined || arg0.field_2470 === undefined) {
            throw new Error('9 ');
        }

        this.#field_5 = null;

        this.#field_10 = new LRUCache<LocType>({ cacheSize: 2048 });

        this.#field_11 = new LRUCache<{
            // 831 obf: bootstrap._oe
            renderModel: ModelRT7;
        }>({
            cacheSize: 1e3,

            // 831 obf: bootstrap.bus._qr
            method_158(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_417();
            },

            // 831 obf: bootstrap.bus._qs
            method_157(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_418();
            }
        });

        this.#field_12 = new LRUCache<BuildModelMain>({ cacheSize: 100 });

        const var3: {
            // 831 obf: bootstrap.id
            id: number;
        } | null = arg0.field_1551 as {
            // 831 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_4 = arg0.field_3139;
        this.#field_5 = arg0.js5ResourceProvider;
        this.#field_7 = arg0.field_1946;
        this.#field_8 = arg0.field_2470;
        const var14 = this.#field_5.method_669(Js5Archive.field_1069)!.method_1151();
        this.#field_6 =
            var14 * Js5ConfigGroup_.method_795(Js5ConfigGroup_.field_1272.field_1273) +
            this.#field_5.method_669(Js5Archive.field_1069)!.method_670(var14);
        this.#field_13 = [null, null, null, null, null, LocalisedText.field_2632[var3!.id]];
    }

    // 831 obf: bootstrap.bus._qk
    method_1985(): number {
        return this.#field_6;
    }

    // 831 obf: bootstrap.bus._qm
    method_1997() {
        return this.#field_8;
    }

    // 831 obf: bootstrap.bus.list
    list(arg0: number): LocType | null {
        let var1 = this.#field_10.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_5!.getFile(
                Js5Archive.field_1069,
                Js5ConfigGroup_.method_796(arg0, Js5ConfigGroup_.field_1272.field_1273),
                Js5ConfigGroup_.method_797(arg0, Js5ConfigGroup_.field_1272.field_1273),
                Js5FetchPriority.field_1050,
                Js5ConfigGroup_.field_1272.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new LocType(arg0, this, this.#field_13.slice(0));
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            var1.postDecode();
            if (var1.field_4108) {
                var1.field_4104 = 0;
                var1.field_4105 = false;
            }
            if (!this.#field_4 && var1.members) {
                (var1 as { field_3073: { length: number } }).field_3073.length = 0;
                var1.quest = null;
            }
            this.#field_10.put(var1, 1, arg0);
        }
        return var1;
    }

    // 831 obf: bootstrap.bus._ri
    method_2670(arg0: unknown): void {
        this.#field_4 = arg0;
        this.method_1987();
    }

    // 831 obf: bootstrap.bus._qj
    method_2619() {
        return this.#field_4;
    }

    // 831 obf: bootstrap.bus._rj
    method_1583(): typeof Js5ResourceProvider | null {
        return this.#field_5;
    }

    // 831 obf: bootstrap.bus._ql
    method_1998() {
        return this.#field_7;
    }

    // 831 obf: bootstrap.bus._rm
    method_3792() {
        return this.#field_11;
    }

    // 831 obf: bootstrap.bus._ro
    method_3793() {
        return this.#field_12;
    }

    // 831 obf: bootstrap.bus._rq
    method_3798(arg0: number): void {
        const globals: typeof globalThis & { buildingCount?: number } = globalThis;
        globals.buildingCount = arg0;
    }

    // 831 obf: bootstrap.bus._ru
    method_1987(): void {
        this.#field_10.method_154();
        this.#field_11.method_154();
        this.#field_12.method_154();
    }

    // 831 obf: bootstrap.bus._rv
    method_1988(arg0: number): void {
        this.#field_10.method_160(arg0);
        this.#field_11.method_160(arg0);
        this.#field_12.method_160(arg0);
    }
}
