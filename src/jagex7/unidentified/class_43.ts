import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { EnumType } from '../game/runetek5/config/enumtype/EnumType';

// 855 obf: bootstrap.bsx
export class class_43 {
    readonly #field_3: typeof Js5ResourceProvider | null = null;
    readonly #field_4: number;
    readonly #field_6;

    // 855 obf: bootstrap.bsx.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._qm
        field_1722: unknown;
        // 855 obf: bootstrap._qo
        field_1849: unknown;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.field_1722 === undefined || arg0.field_1849 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('913 ');
        }

        this.#field_6 = new LRUCache<EnumType>({ cacheSize: 128 });

        this.#field_3 = arg0.js5ResourceProvider;
        const var7 = this.#field_3.method_155(Js5Archive.field_400)!.method_1591();
        this.#field_4 =
            var7 * Js5ConfigGroup_.method_169(Js5ConfigGroup_.field_338.field_336) +
            this.#field_3.method_155(Js5Archive.field_400)!.method_156(var7);
    }

    // 855 obf: bootstrap.bsx._qd
    method_1357(): number {
        return this.#field_4;
    }

    // 855 obf: bootstrap.bsx.list
    list(arg0: number): EnumType | null {
        let var1 = this.#field_6.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.field_400,
                Js5ConfigGroup_.method_170(arg0, Js5ConfigGroup_.field_338.field_336),
                Js5ConfigGroup_.method_171(arg0, Js5ConfigGroup_.field_338.field_336),
                Js5FetchPriority.field_324,
                Js5ConfigGroup_.field_338.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new EnumType({
                myID: arg0,
                myList: this
            });
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            this.#field_6.put(var1, 1, arg0);
        }
        return var1;
    }

    // 855 obf: bootstrap.bsx._rh
    method_456(): void {
        this.#field_6.method_380();
    }

    // 855 obf: bootstrap.bsx._rj
    method_457(arg0: number): void {
        this.#field_6.method_454(arg0);
    }
}
