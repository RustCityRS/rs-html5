import type { class_139 } from '../../../../unidentified/class_139';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Js5Index } from '../../../../js5/index/Js5Index';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { BASType } from './BASType';

// 780 obf: bootstrap.bwh
export class BASTypeList {
    readonly #field_3: {
        // 780 obf: bootstrap._srd
        method_537: (arg0: class_139) => { method_492: (arg0: number) => number };

        // 780 obf: bootstrap.getFile
        getFile: (arg0: class_139, arg1: number, arg2: number, arg3: number, arg4: number) => Packet | null | undefined;
    } | null = null;
    readonly #field_4: number;
    readonly #field_7;

    // 780 obf: bootstrap.bwh.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._qf
        field_766: unknown;
        // 780 obf: bootstrap._qg
        field_729: unknown;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.field_766 === undefined || arg0.field_729 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('812 ');
        }

        let var6: BASType | null = null;
        this.#field_7 = new LRUCache({ cacheSize: 64 });

        (this.#field_3 as
            | {
                  // 780 obf: bootstrap._srd
                  method_537: (arg0: unknown) => Js5Index | null;

                  // 780 obf: bootstrap.getFile
                  getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => Packet | null | undefined;
              }
            | {}
            | null
            | undefined) = arg0.js5ResourceProvider;
        this.#field_4 = this.#field_3!.method_537(Js5Archive.JS5_CONFIG).method_492(Js5ConfigGroup_.field_349.field_327);
        var6 = new BASType(-1, this);
    }

    // 780 obf: bootstrap.bwh._pv
    method_1806(): number {
        return this.#field_4;
    }

    // 780 obf: bootstrap.bwh.list
    list(arg0: number): {} | null {
        let var1 = this.#field_7.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.JS5_CONFIG,
                Js5ConfigGroup_.field_349.field_327,
                arg0,
                Js5FetchPriority.field_574,
                Js5ConfigGroup_.field_349.priority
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

    // 780 obf: bootstrap.bwh._rd
    method_1807(): void {
        this.#field_7.method_179();
    }

    // 780 obf: bootstrap.bwh._re
    method_1808(arg0: number): void {
        this.#field_7.method_529(arg0);
    }
}
