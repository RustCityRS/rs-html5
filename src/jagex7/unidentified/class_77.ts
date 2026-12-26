import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { EnumType } from '../game/runetek5/config/enumtype/EnumType';

// 854 obf: bootstrap.byq
export class class_77 {
    readonly #field_3: typeof Js5ResourceProvider | null = null;
    readonly #field_4: number;
    readonly #field_6;

    // 854 obf: bootstrap.byq.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._qt
        field_1177: unknown;
        // 854 obf: bootstrap._qu
        field_1337: unknown;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.field_1177 === undefined || arg0.field_1337 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('1122 ');
        }

        this.#field_6 = new LRUCache<EnumType>({ cacheSize: 128 });

        this.#field_3 = arg0.js5ResourceProvider;
        const var7 = this.#field_3.method_403(Js5Archive.field_661)!.method_1007();
        this.#field_4 =
            var7 * Js5ConfigGroup_.method_525(Js5ConfigGroup_.field_595.field_593) +
            this.#field_3.method_403(Js5Archive.field_661)!.method_404(var7);
    }

    // 854 obf: bootstrap.byq._qj
    method_2069(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.byq.list
    list(arg0: number): EnumType | null {
        let var1 = this.#field_6.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.field_661,
                Js5ConfigGroup_.method_526(arg0, Js5ConfigGroup_.field_595.field_593),
                Js5ConfigGroup_.method_527(arg0, Js5ConfigGroup_.field_595.field_593),
                Js5FetchPriority.field_463,
                Js5ConfigGroup_.field_595.priority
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

    // 854 obf: bootstrap.byq._rm
    method_2071(): void {
        this.#field_6.method_64();
    }

    // 854 obf: bootstrap.byq._ro
    method_2072(arg0: number): void {
        this.#field_6.method_523(arg0);
    }
}
