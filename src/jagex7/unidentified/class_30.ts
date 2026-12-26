import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { EnumType } from '../game/runetek5/config/enumtype/EnumType';

// 831 obf: bootstrap.bju
export class class_30 {
    readonly #field_3: typeof Js5ResourceProvider | null = null;
    readonly #field_4: number;
    readonly #field_6;

    // 831 obf: bootstrap.bju.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._qu
        field_1611: unknown;
        // 831 obf: bootstrap._qv
        field_1551: unknown;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.field_1611 === undefined || arg0.field_1551 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('122 ');
        }

        this.#field_6 = new LRUCache<EnumType>({ cacheSize: 128 });

        this.#field_3 = arg0.js5ResourceProvider;
        const var7 = this.#field_3.method_669(Js5Archive.field_1070)!.method_1151();
        this.#field_4 =
            var7 * Js5ConfigGroup_.method_795(Js5ConfigGroup_.field_1275.field_1273) +
            this.#field_3.method_669(Js5Archive.field_1070)!.method_670(var7);
    }

    // 831 obf: bootstrap.bju._qk
    method_1985(): number {
        return this.#field_4;
    }

    // 831 obf: bootstrap.bju.list
    list(arg0: number): EnumType | null {
        let var1 = this.#field_6.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.field_1070,
                Js5ConfigGroup_.method_796(arg0, Js5ConfigGroup_.field_1275.field_1273),
                Js5ConfigGroup_.method_797(arg0, Js5ConfigGroup_.field_1275.field_1273),
                Js5FetchPriority.field_1050,
                Js5ConfigGroup_.field_1275.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new EnumType({
                myID: arg0,
                myList: this
            });
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            this.#field_6.put(var1, 1, arg0);
        }
        return var1;
    }

    // 831 obf: bootstrap.bju._ru
    method_1987(): void {
        this.#field_6.method_154();
    }

    // 831 obf: bootstrap.bju._rv
    method_1988(arg0: number): void {
        this.#field_6.method_160(arg0);
    }
}
