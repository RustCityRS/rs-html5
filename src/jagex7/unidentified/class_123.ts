import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { class_124 } from './class_124';

// 822 obf: bootstrap.nj
export class class_123 {
    readonly #field_3: typeof Js5ResourceProvider | null = null;
    readonly #field_4: number;
    readonly #field_6;

    // 822 obf: bootstrap.nj.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._qg
        field_1364: unknown;
        // 822 obf: bootstrap._qk
        field_1309: unknown;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.field_1364 === undefined || arg0.field_1309 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('859 ');
        }

        this.#field_6 = new LRUCache<class_124>({ cacheSize: 128 });

        this.#field_3 = arg0.js5ResourceProvider;
        const var7 = this.#field_3.method_146(Js5Archive.field_575)!.method_1286();
        this.#field_4 =
            var7 * Js5ConfigGroup_.method_543(Js5ConfigGroup_.field_622.field_620) +
            this.#field_3.method_146(Js5Archive.field_575)!.method_147(var7);
    }

    // 822 obf: bootstrap.nj._pv
    method_2454(): number {
        return this.#field_4;
    }

    // 822 obf: bootstrap.nj.list
    list(arg0: number): class_124 | null {
        let var1 = this.#field_6.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.field_575,
                Js5ConfigGroup_.method_544(arg0, Js5ConfigGroup_.field_622.field_620),
                Js5ConfigGroup_.method_545(arg0, Js5ConfigGroup_.field_622.field_620),
                Js5FetchPriority.field_191,
                Js5ConfigGroup_.field_622.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new class_124({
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

    // 822 obf: bootstrap.nj._rg
    method_2456(): void {
        this.#field_6.method_33();
    }

    // 822 obf: bootstrap.nj._rh
    method_2457(arg0: number): void {
        this.#field_6.method_486(arg0);
    }
}
