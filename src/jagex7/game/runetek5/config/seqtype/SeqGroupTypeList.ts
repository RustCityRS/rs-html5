import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { SeqGroupType } from './SeqGroupType';

// 831 obf: bootstrap.blk
export class SeqGroupTypeList {
    readonly #field_3: {
        // 831 obf: bootstrap._qhg
        method_669: (arg0: unknown, arg1: number) => { method_1151: () => number };

        // 831 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => Packet | null | undefined;
    } | null = null;
    readonly #field_4: number;
    readonly #field_6;

    // 831 obf: bootstrap.blk.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._qu
        field_1611: unknown;
        // 831 obf: bootstrap._qv
        field_1551: unknown;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.field_1611 === undefined || arg0.field_1551 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('528 ');
        }

        this.#field_6 = new LRUCache({ cacheSize: 64 });

        (this.#field_3 as
            | {
                  // 831 obf: bootstrap._qhg
                  method_669: (arg0: unknown, arg1: number) => { method_1151: () => number };

                  // 831 obf: bootstrap.getFile
                  getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => Packet | null | undefined;
              }
            | {}
            | null
            | undefined) = arg0.js5ResourceProvider;
        this.#field_4 = this.#field_3!.method_669(Js5Archive.field_1060, Js5ConfigGroup_.field_1322.field_1267).method_1151();
    }

    // 831 obf: bootstrap.blk._qk
    method_1985(): number {
        return this.#field_4;
    }

    // 831 obf: bootstrap.blk.list
    list(arg0: number): {} | null {
        let var1 = this.#field_6.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.field_1060,
                Js5ConfigGroup_.field_1322.field_1267,
                arg0,
                Js5FetchPriority.field_1050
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

    // 831 obf: bootstrap.blk._ru
    method_1987(): void {
        this.#field_6.method_154();
    }

    // 831 obf: bootstrap.blk._rv
    method_1988(arg0: number): void {
        this.#field_6.method_160(arg0 * 10);
    }
}
