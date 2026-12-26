import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { SeqGroupType } from './SeqGroupType';

// 822 obf: bootstrap.ik
export class SeqGroupTypeList {
    readonly #field_3: {
        // 822 obf: bootstrap._pzr
        method_146: (arg0: unknown, arg1: number) => { method_1286: () => number };

        // 822 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => Packet | null | undefined;
    } | null = null;
    readonly #field_4: number;
    readonly #field_6;

    // 822 obf: bootstrap.ik.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._qg
        field_1364: unknown;
        // 822 obf: bootstrap._qk
        field_1309: unknown;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.field_1364 === undefined || arg0.field_1309 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('1265 ');
        }

        this.#field_6 = new LRUCache({ cacheSize: 64 });

        (this.#field_3 as
            | {
                  // 822 obf: bootstrap._pzr
                  method_146: (arg0: unknown, arg1: number) => { method_1286: () => number };

                  // 822 obf: bootstrap.getFile
                  getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => Packet | null | undefined;
              }
            | {}
            | null
            | undefined) = arg0.js5ResourceProvider;
        this.#field_4 = this.#field_3!.method_146(Js5Archive.field_565, Js5ConfigGroup_.field_669.field_614).method_1286();
    }

    // 822 obf: bootstrap.ik._pv
    method_2454(): number {
        return this.#field_4;
    }

    // 822 obf: bootstrap.ik.list
    list(arg0: number): {} | null {
        let var1 = this.#field_6.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.field_565,
                Js5ConfigGroup_.field_669.field_614,
                arg0,
                Js5FetchPriority.field_191
            );
            if (var2 === null) {
                return null;
            }
            var1 = new SeqGroupType(arg0, this);
            if (var2 !== undefined) {
                (var1 as { decode: (arg0: {}) => void }).decode(var2);
            }
            this.#field_6.put(var1, 1, arg0);
        }
        return var1;
    }

    // 822 obf: bootstrap.ik._rg
    method_2456(): void {
        this.#field_6.method_33();
    }

    // 822 obf: bootstrap.ik._rh
    method_2457(arg0: number): void {
        this.#field_6.method_486(arg0 * 10);
    }
}
