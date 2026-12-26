import type { class_45 } from '../../../../unidentified/class_45';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Js5Index } from '../../../../js5/index/Js5Index';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { BASType } from './BASType';

// 854 obf: bootstrap.zu
export class BASTypeList {
    readonly #field_3: {
        // 854 obf: bootstrap._qix
        method_403: (arg0: class_45) => { method_404: (arg0: number) => number };

        // 854 obf: bootstrap.getFile
        getFile: (arg0: class_45, arg1: number, arg2: number, arg3: number, arg4: number) => Packet | null | undefined;
    } | null = null;
    readonly #field_4: number;
    readonly #field_7;

    // 854 obf: bootstrap.zu.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._qt
        field_1177: unknown;
        // 854 obf: bootstrap._qu
        field_1337: unknown;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.field_1177 === undefined || arg0.field_1337 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('1194 ');
        }

        let var6: BASType | null = null;
        this.#field_7 = new LRUCache({ cacheSize: 64 });

        (this.#field_3 as
            | {
                  // 854 obf: bootstrap._qix
                  method_403: (arg0: unknown) => Js5Index | null;

                  // 854 obf: bootstrap.getFile
                  getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => Packet | null | undefined;
              }
            | {}
            | null
            | undefined) = arg0.js5ResourceProvider;
        this.#field_4 = this.#field_3!.method_403(Js5Archive.field_652).method_404(Js5ConfigGroup_.field_609.field_587);
        var6 = new BASType(-1, this);
    }

    // 854 obf: bootstrap.zu._qj
    method_2069(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.zu.list
    list(arg0: number): {} | null {
        let var1 = this.#field_7.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.field_652,
                Js5ConfigGroup_.field_609.field_587,
                arg0,
                Js5FetchPriority.field_463,
                Js5ConfigGroup_.field_609.priority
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

    // 854 obf: bootstrap.zu._rm
    method_2071(): void {
        this.#field_7.method_64();
    }

    // 854 obf: bootstrap.zu._ro
    method_2072(arg0: number): void {
        this.#field_7.method_523(arg0);
    }
}
