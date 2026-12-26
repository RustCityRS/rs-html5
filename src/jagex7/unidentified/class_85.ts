import type { Packet } from '../bytepacking/Packet';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { class_65 } from './class_65';
import { CP1252 } from '../core/stringtools/CP1252';
import { Huffman } from '../game/runetek5/compression/huffman/Huffman';

// 855 obf: bootstrap.it.d
// 855 obf: bootstrap.it
export class class_85 {
    // 855 obf: bootstrap.it.a
    static #field_7031: typeof Huffman;

    private constructor() {}

    // 855 obf: bootstrap.it.g
    // 855 obf: bootstrap.it._bg
    static method_1(arg0: typeof Js5ResourceProvider, arg1: class_65, arg2: string): void {
        class_85.#field_7031 = Huffman;
        class_85.#field_7031.method_1(arg0, arg1, arg2);
        class_85.#field_7031.ready();
    }

    // 855 obf: bootstrap.it.c
    // 855 obf: bootstrap.it._xzq
    static method_3807(arg0: Packet, arg1: string): number {
        if (!class_85.#field_7031.ready()) {
            throw new Error('1748 ');
        }
        const var1 = arg0.getPos();
        const var2 = CP1252.method_624(arg1);
        arg0.method_638(var2.length);
        const var3 = class_85.#field_7031.method_4009(var2, 0, var2.length, new Uint8Array(arg0.getData()), arg0.getPos());
        arg0.setPos(arg0.getPos() + var3);
        return arg0.getPos() - var1;
    }

    // 855 obf: bootstrap.it.b
    // 855 obf: bootstrap.it._xzs
    static method_3612(arg0: Packet): string {
        if (!class_85.#field_7031.ready()) {
            throw new Error('1749 ');
        }
        const var1 = arg0.method_652();
        const var2: number[] = [];
        const var3 = class_85.#field_7031.decode(new Uint8Array(arg0.getData()), arg0.getPos(), var2, 0, var1);
        arg0.setPos(arg0.getPos() + var3);
        return CP1252.method_625(var2);
    }

    // 855 obf: bootstrap.it.e
    // 855 obf: bootstrap.it._jw
    static ready(): boolean {
        return class_85.#field_7031.ready();
    }
}
