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

// 831 obf: bootstrap.iv
// 831 obf: bootstrap.iv.a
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

    // 831 obf: bootstrap.iv.<init>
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
            throw new Error('900 ');
        }

        this.#field_8 = new LRUCache<NPCType>({ cacheSize: 64 });

        this.#field_9 = new LRUCache<{
            // 831 obf: bootstrap._oe
            renderModel: ModelRT7;
        }>({
            cacheSize: 50,

            // 831 obf: bootstrap.iv._qr
            method_158(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_417();
            },

            // 831 obf: bootstrap.iv._qs
            method_157(arg0: { renderModel: ModelRT7 }): void {
                arg0.renderModel.method_418();
            }
        });

        this.#field_10 = new LRUCache<BuildNPCMain>({ cacheSize: 100 });

        this.#field_11 = new LRUCache<ModelRT7>({
            cacheSize: 5,

            // 831 obf: bootstrap.iv._qr
            method_158(arg0: ModelRT7): void {
                arg0.method_417();
            },

            // 831 obf: bootstrap.iv._qs
            method_157(arg0: ModelRT7): void {
                arg0.method_418();
            }
        });

        this.#field_12 = new LRUCache<Model>({ cacheSize: 5 });

        this.#field_1 = arg0.field_1611;
        const var2: {
            // 831 obf: bootstrap.id
            id: number;
        } | null = arg0.field_1551 as {
            // 831 obf: bootstrap.id
            id: number;
        } | null;
        this.#field_3 = arg0.field_3139;
        this.#field_4 = arg0.js5ResourceProvider;
        this.#field_6 = arg0.field_1946;
        this.#field_7 = arg0.field_2470;
        const var14 = this.#field_4.method_669(Js5Archive.field_1071)!.method_1151();
        this.#field_5 =
            var14 * Js5ConfigGroup_.method_795(Js5ConfigGroup_.field_1276.field_1273) +
            this.#field_4.method_669(Js5Archive.field_1071)!.method_670(var14);
        this.#field_13 = [null, null, null, null, null, LocalisedText.field_2632[var2!.id]];
    }

    // 831 obf: bootstrap.iv._qk
    method_1985(): number {
        return this.#field_5;
    }

    // 831 obf: bootstrap.iv.list
    list(arg0: number): NPCType | null {
        let var1 = this.#field_8.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_4.getFile(
                Js5Archive.field_1071,
                Js5ConfigGroup_.method_796(arg0, Js5ConfigGroup_.field_1276.field_1273),
                Js5ConfigGroup_.method_797(arg0, Js5ConfigGroup_.field_1276.field_1273),
                Js5FetchPriority.field_1050,
                Js5ConfigGroup_.field_1276.priority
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

    // 831 obf: bootstrap.iv._qj
    method_2619() {
        return this.#field_3;
    }

    // 831 obf: bootstrap.iv._ri
    method_2670(arg0: unknown): void {
        this.#field_3 = arg0;
    }

    // 831 obf: bootstrap.iv._rj
    method_1583(): typeof Js5ResourceProvider {
        return this.#field_4;
    }

    // 831 obf: bootstrap.iv._ql
    method_1998() {
        return this.#field_6;
    }

    // 831 obf: bootstrap.iv._qm
    method_1997() {
        return this.#field_7;
    }

    // 831 obf: bootstrap.iv._wzs
    method_2621() {
        return this.#field_9;
    }

    // 831 obf: bootstrap.iv._wzu
    method_2622() {
        return this.#field_10;
    }

    // 831 obf: bootstrap.iv._wzw
    method_2624() {
        return this.#field_11;
    }

    // 831 obf: bootstrap.iv._wzx
    method_2623() {
        return this.#field_12;
    }

    // 831 obf: bootstrap.iv._wzy
    method_2620() {
        return this.#field_1;
    }

    // 831 obf: bootstrap.iv._ru
    method_1987(): void {
        this.#field_8.method_154();
        this.#field_9.method_154();
        this.#field_10.method_154();
        this.#field_11.method_154();
        this.#field_12.method_154();
    }

    // 831 obf: bootstrap.iv._rv
    method_1988(arg0: number): void {
        this.#field_8.method_160(arg0);
        this.#field_9.method_160(arg0);
        this.#field_10.method_160(arg0);
        this.#field_11.method_160(arg0);
        this.#field_12.method_160(arg0);
    }
}
