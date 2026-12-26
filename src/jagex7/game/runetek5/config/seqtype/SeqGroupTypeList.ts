import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { SeqGroupType } from './SeqGroupType';

// 780 obf: bootstrap.xu
export class SeqGroupTypeList {
    readonly #field_3: {
        // 780 obf: bootstrap._srd
        method_537: (arg0: unknown, arg1: number) => { method_490: () => number };

        // 780 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => Packet | null | undefined;
    } | null = null;
    readonly #field_4: number;
    readonly #field_6;

    // 780 obf: bootstrap.xu.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._qf
        field_766: unknown;
        // 780 obf: bootstrap._qg
        field_729: unknown;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.field_766 === undefined || arg0.field_729 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('1141 ');
        }

        this.#field_6 = new LRUCache({ cacheSize: 64 });

        (this.#field_3 as
            | {
                  // 780 obf: bootstrap._srd
                  method_537: (arg0: unknown, arg1: number) => { method_490: () => number };

                  // 780 obf: bootstrap.getFile
                  getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => Packet | null | undefined;
              }
            | {}
            | null
            | undefined) = arg0.js5ResourceProvider;
        this.#field_4 = this.#field_3!.method_537(Js5Archive.JS5_CONFIG, Js5ConfigGroup_.field_382.field_327).method_490();
    }

    // 780 obf: bootstrap.xu._pv
    method_1806(): number {
        return this.#field_4;
    }

    // 780 obf: bootstrap.xu.list
    list(arg0: number): {} | null {
        let var1 = this.#field_6.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.JS5_CONFIG,
                Js5ConfigGroup_.field_382.field_327,
                arg0,
                Js5FetchPriority.field_574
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

    // 780 obf: bootstrap.xu._rd
    method_1807(): void {
        this.#field_6.method_179();
    }

    // 780 obf: bootstrap.xu._re
    method_1808(arg0: number): void {
        this.#field_6.method_529(arg0 * 10);
    }
}
