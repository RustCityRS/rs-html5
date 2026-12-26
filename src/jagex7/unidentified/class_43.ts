import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { class_154 } from './class_154';

// 783 obf: bootstrap.bkz
export class class_43 {
    readonly #field_3: typeof Js5ResourceProvider | null = null;
    readonly #field_4: number;
    readonly #field_6;

    // 783 obf: bootstrap.bkz.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._qe
        field_650: unknown;
        // 783 obf: bootstrap._qf
        field_604: unknown;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.field_650 === undefined || arg0.field_604 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('1017 ');
        }

        this.#field_6 = new LRUCache<class_154>({ cacheSize: 128 });

        this.#field_3 = arg0.js5ResourceProvider;
        const var7 = this.#field_3.method_309(Js5Archive.field_1003)!.method_553();
        this.#field_4 =
            var7 * Js5ConfigGroup_.method_902(Js5ConfigGroup_.field_1124.field_1122) +
            this.#field_3.method_309(Js5Archive.field_1003)!.method_310(var7);
    }

    // 783 obf: bootstrap.bkz._pu
    method_1892(): number {
        return this.#field_4;
    }

    // 783 obf: bootstrap.bkz.list
    list(arg0: number): class_154 | null {
        let var1 = this.#field_6.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.field_1003,
                Js5ConfigGroup_.method_903(arg0, Js5ConfigGroup_.field_1124.field_1122),
                Js5ConfigGroup_.method_904(arg0, Js5ConfigGroup_.field_1124.field_1122),
                Js5FetchPriority.field_393,
                Js5ConfigGroup_.field_1124.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new class_154({
                myID: arg0,
                field_169: this
            });
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            this.#field_6.put(var1, 1, arg0);
        }
        return var1;
    }

    // 783 obf: bootstrap.bkz._re
    method_1894(): void {
        this.#field_6.method_388();
    }

    // 783 obf: bootstrap.bkz._rf
    method_1895(arg0: number): void {
        this.#field_6.method_434(arg0);
    }
}
