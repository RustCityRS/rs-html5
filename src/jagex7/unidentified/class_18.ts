import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { class_179 } from './class_179';

// 789 obf: bootstrap.bdj
export class class_18 {
    readonly #field_3: typeof Js5ResourceProvider | null = null;
    readonly #field_4: number;
    readonly #field_6;

    // 789 obf: bootstrap.bdj.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._qd
        field_1294: unknown;
        // 789 obf: bootstrap._qf
        field_1269: unknown;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.field_1294 === undefined || arg0.field_1269 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('555 ');
        }

        this.#field_6 = new LRUCache<class_179>({ cacheSize: 128 });

        this.#field_3 = arg0.js5ResourceProvider;
        const var7 = this.#field_3.method_131(Js5Archive.field_284)!.method_1162();
        this.#field_4 =
            var7 * Js5ConfigGroup_.method_244(Js5ConfigGroup_.field_488.field_486) +
            this.#field_3.method_131(Js5Archive.field_284)!.method_132(var7);
    }

    // 789 obf: bootstrap.bdj._pu
    method_2435(): number {
        return this.#field_4;
    }

    // 789 obf: bootstrap.bdj.list
    list(arg0: number): class_179 | null {
        let var1 = this.#field_6.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.field_284,
                Js5ConfigGroup_.method_245(arg0, Js5ConfigGroup_.field_488.field_486),
                Js5ConfigGroup_.method_246(arg0, Js5ConfigGroup_.field_488.field_486),
                Js5FetchPriority.field_210,
                Js5ConfigGroup_.field_488.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new class_179({
                myID: arg0,
                field_1624: this
            });
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            this.#field_6.put(var1, 1, arg0);
        }
        return var1;
    }

    // 789 obf: bootstrap.bdj._rb
    method_2065(): void {
        this.#field_6.method_444();
    }

    // 789 obf: bootstrap.bdj._rc
    method_2066(arg0: number): void {
        this.#field_6.method_588(arg0);
    }
}
