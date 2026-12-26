import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { class_6 } from './class_6';

// 780 obf: bootstrap.ry
export class class_154 {
    readonly #field_3: typeof Js5ResourceProvider | null = null;
    readonly #field_4: number;
    readonly #field_6;

    // 780 obf: bootstrap.ry.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._qf
        field_766: unknown;
        // 780 obf: bootstrap._qg
        field_729: unknown;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.field_766 === undefined || arg0.field_729 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('741 ');
        }

        this.#field_6 = new LRUCache<class_6>({ cacheSize: 128 });

        this.#field_3 = arg0.js5ResourceProvider;
        const var7 = this.#field_3.method_537(Js5Archive.field_883)!.method_490();
        this.#field_4 =
            var7 * Js5ConfigGroup_.method_165(Js5ConfigGroup_.field_335.field_333) +
            this.#field_3.method_537(Js5Archive.field_883)!.method_492(var7);
    }

    // 780 obf: bootstrap.ry._pv
    method_1806(): number {
        return this.#field_4;
    }

    // 780 obf: bootstrap.ry.list
    list(arg0: number): class_6 | null {
        let var1 = this.#field_6.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.field_883,
                Js5ConfigGroup_.method_166(arg0, Js5ConfigGroup_.field_335.field_333),
                Js5ConfigGroup_.method_167(arg0, Js5ConfigGroup_.field_335.field_333),
                Js5FetchPriority.field_574,
                Js5ConfigGroup_.field_335.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new class_6({
                myID: arg0,
                field_2127: this
            });
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            this.#field_6.put(var1, 1, arg0);
        }
        return var1;
    }

    // 780 obf: bootstrap.ry._rd
    method_1807(): void {
        this.#field_6.method_179();
    }

    // 780 obf: bootstrap.ry._re
    method_1808(arg0: number): void {
        this.#field_6.method_529(arg0);
    }
}
