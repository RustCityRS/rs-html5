import type { class_136 } from '../../../../unidentified/class_136';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Js5Index } from '../../../../js5/index/Js5Index';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { BASType } from './BASType';

// 783 obf: bootstrap.buk
export class BASTypeList {
    readonly #field_3: {
        // 783 obf: bootstrap._ssb
        method_309: (arg0: class_136) => { method_310: (arg0: number) => number };

        // 783 obf: bootstrap.getFile
        getFile: (arg0: class_136, arg1: number, arg2: number, arg3: number, arg4: number) => Packet | null | undefined;
    } | null = null;
    readonly #field_4: number;
    readonly #field_7;

    // 783 obf: bootstrap.buk.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._qe
        field_650: unknown;
        // 783 obf: bootstrap._qf
        field_604: unknown;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.field_650 === undefined || arg0.field_604 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('1088 ');
        }

        let var6: BASType | null = null;
        this.#field_7 = new LRUCache({ cacheSize: 64 });

        (this.#field_3 as
            | {
                  // 783 obf: bootstrap._ssb
                  method_309: (arg0: unknown) => Js5Index | null;

                  // 783 obf: bootstrap.getFile
                  getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => Packet | null | undefined;
              }
            | {}
            | null
            | undefined) = arg0.js5ResourceProvider;
        this.#field_4 = this.#field_3!.method_309(Js5Archive.JS5_CONFIG).method_310(Js5ConfigGroup_.field_1138.field_634);
        var6 = new BASType(-1, this);
    }

    // 783 obf: bootstrap.buk._pu
    method_1892(): number {
        return this.#field_4;
    }

    // 783 obf: bootstrap.buk.list
    list(arg0: number): {} | null {
        let var1 = this.#field_7.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.JS5_CONFIG,
                Js5ConfigGroup_.field_1138.field_634,
                arg0,
                Js5FetchPriority.field_393,
                Js5ConfigGroup_.field_1138.priority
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

    // 783 obf: bootstrap.buk._re
    method_1894(): void {
        this.#field_7.method_388();
    }

    // 783 obf: bootstrap.buk._rf
    method_1895(arg0: number): void {
        this.#field_7.method_434(arg0);
    }
}
