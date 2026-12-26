import type { class_65 } from '../../../../unidentified/class_65';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Js5Index } from '../../../../js5/index/Js5Index';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { BASType } from './BASType';

// 855 obf: bootstrap.jl
export class BASTypeList {
    readonly #field_3: {
        // 855 obf: bootstrap._qjd
        method_155: (arg0: class_65) => { method_156: (arg0: number) => number };

        // 855 obf: bootstrap.getFile
        getFile: (arg0: class_65, arg1: number, arg2: number, arg3: number, arg4: number) => Packet | null | undefined;
    } | null = null;
    readonly #field_4: number;
    readonly #field_7;

    // 855 obf: bootstrap.jl.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._qm
        field_1722: unknown;
        // 855 obf: bootstrap._qo
        field_1849: unknown;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.field_1722 === undefined || arg0.field_1849 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('985 ');
        }

        let var6: BASType | null = null;
        this.#field_7 = new LRUCache({ cacheSize: 64 });

        (this.#field_3 as
            | {
                  // 855 obf: bootstrap._qjd
                  method_155: (arg0: unknown) => Js5Index | null;

                  // 855 obf: bootstrap.getFile
                  getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => Packet | null | undefined;
              }
            | {}
            | null
            | undefined) = arg0.js5ResourceProvider;
        this.#field_4 = this.#field_3!.method_155(Js5Archive.field_391).method_156(Js5ConfigGroup_.field_352.field_330);
        var6 = new BASType(-1, this);
    }

    // 855 obf: bootstrap.jl._qd
    method_1357(): number {
        return this.#field_4;
    }

    // 855 obf: bootstrap.jl.list
    list(arg0: number): {} | null {
        let var1 = this.#field_7.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.field_391,
                Js5ConfigGroup_.field_352.field_330,
                arg0,
                Js5FetchPriority.field_324,
                Js5ConfigGroup_.field_352.priority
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

    // 855 obf: bootstrap.jl._rh
    method_456(): void {
        this.#field_7.method_380();
    }

    // 855 obf: bootstrap.jl._rj
    method_457(arg0: number): void {
        this.#field_7.method_454(arg0);
    }
}
