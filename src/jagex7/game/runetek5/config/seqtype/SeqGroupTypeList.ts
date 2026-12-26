import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { SeqGroupType } from './SeqGroupType';

// 789 obf: bootstrap.bwv
export class SeqGroupTypeList {
    readonly #field_3: {
        // 789 obf: bootstrap._prr
        method_131: (arg0: unknown, arg1: number) => { method_1162: () => number };

        // 789 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => Packet | null | undefined;
    } | null = null;
    readonly #field_4: number;
    readonly #field_6;

    // 789 obf: bootstrap.bwv.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._qd
        field_1294: unknown;
        // 789 obf: bootstrap._qf
        field_1269: unknown;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.field_1294 === undefined || arg0.field_1269 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('956 ');
        }

        this.#field_6 = new LRUCache({ cacheSize: 64 });

        (this.#field_3 as
            | {
                  // 789 obf: bootstrap._prr
                  method_131: (arg0: unknown, arg1: number) => { method_1162: () => number };

                  // 789 obf: bootstrap.getFile
                  getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => Packet | null | undefined;
              }
            | {}
            | null
            | undefined) = arg0.js5ResourceProvider;
        this.#field_4 = this.#field_3!.method_131(Js5Archive.JS5_CONFIG, Js5ConfigGroup_.field_535.field_480).method_1162();
    }

    // 789 obf: bootstrap.bwv._pu
    method_2435(): number {
        return this.#field_4;
    }

    // 789 obf: bootstrap.bwv.list
    list(arg0: number): {} | null {
        let var1 = this.#field_6.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.JS5_CONFIG,
                Js5ConfigGroup_.field_535.field_480,
                arg0,
                Js5FetchPriority.field_210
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

    // 789 obf: bootstrap.bwv._rb
    method_2065(): void {
        this.#field_6.method_444();
    }

    // 789 obf: bootstrap.bwv._rc
    method_2066(arg0: number): void {
        this.#field_6.method_588(arg0 * 10);
    }
}
