import type { class_25 } from '../../../../unidentified/class_25';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Js5Index } from '../../../../js5/index/Js5Index';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { BASType } from './BASType';

// 789 obf: bootstrap.bbx
export class BASTypeList {
    readonly #field_3: {
        // 789 obf: bootstrap._prr
        method_131: (arg0: class_25) => { method_132: (arg0: number) => number };

        // 789 obf: bootstrap.getFile
        getFile: (arg0: class_25, arg1: number, arg2: number, arg3: number, arg4: number) => Packet | null | undefined;
    } | null = null;
    readonly #field_4: number;
    readonly #field_7;

    // 789 obf: bootstrap.bbx.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._qd
        field_1294: unknown;
        // 789 obf: bootstrap._qf
        field_1269: unknown;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.field_1294 === undefined || arg0.field_1269 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('626 ');
        }

        let var6: BASType | null = null;
        this.#field_7 = new LRUCache({ cacheSize: 64 });

        (this.#field_3 as
            | {
                  // 789 obf: bootstrap._prr
                  method_131: (arg0: unknown) => Js5Index | null;

                  // 789 obf: bootstrap.getFile
                  getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => Packet | null | undefined;
              }
            | {}
            | null
            | undefined) = arg0.js5ResourceProvider;
        this.#field_4 = this.#field_3!.method_131(Js5Archive.JS5_CONFIG).method_132(Js5ConfigGroup_.field_502.field_480);
        var6 = new BASType(-1, this);
    }

    // 789 obf: bootstrap.bbx._pu
    method_2435(): number {
        return this.#field_4;
    }

    // 789 obf: bootstrap.bbx.list
    list(arg0: number): {} | null {
        let var1 = this.#field_7.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.JS5_CONFIG,
                Js5ConfigGroup_.field_502.field_480,
                arg0,
                Js5FetchPriority.field_210,
                Js5ConfigGroup_.field_502.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new BASType(arg0, this);
            if (var2 !== undefined) {
                (var1 as { decode: (arg0: {}) => void }).decode(var2);
            }
            this.#field_7.put(var1, 1, arg0);
        }
        return var1;
    }

    // 789 obf: bootstrap.bbx._rb
    method_2065(): void {
        this.#field_7.method_444();
    }

    // 789 obf: bootstrap.bbx._rc
    method_2066(arg0: number): void {
        this.#field_7.method_588(arg0);
    }
}
