import type { Packet } from '../bytepacking/Packet';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { class_45 } from './class_45';
import { CP1252 } from '../core/stringtools/CP1252';
import { Huffman } from '../game/runetek5/compression/huffman/Huffman';

// 854 obf: bootstrap.bcz.d
// 854 obf: bootstrap.bcz
export class class_8 {
    // 854 obf: bootstrap.bcz.a
    static #field_7020: typeof Huffman;

    private constructor() {}

    // 854 obf: bootstrap.bcz.g
    // 854 obf: bootstrap.bcz._bg
    static method_1(arg0: typeof Js5ResourceProvider, arg1: class_45, arg2: string): void {
        class_8.#field_7020 = Huffman;
        class_8.#field_7020.method_1(arg0, arg1, arg2);
        class_8.#field_7020.ready();
    }

    // 854 obf: bootstrap.bcz.c
    // 854 obf: bootstrap.bcz._xyo
    static method_3687(arg0: Packet, arg1: string): number {
        if (!class_8.#field_7020.ready()) {
            throw new Error('1957 ');
        }
        const var1 = arg0.getPos();
        const var2 = CP1252.method_138(arg1);
        arg0.method_155(var2.length);
        const var3 = class_8.#field_7020.method_4012(var2, 0, var2.length, new Uint8Array(arg0.getData()), arg0.getPos());
        arg0.setPos(arg0.getPos() + var3);
        return arg0.getPos() - var1;
    }

    // 854 obf: bootstrap.bcz.b
    // 854 obf: bootstrap.bcz._xyq
    static method_2330(arg0: Packet): string {
        if (!class_8.#field_7020.ready()) {
            throw new Error('1958 ');
        }
        const var1 = arg0.method_167();
        const var2: number[] = [];
        const var3 = class_8.#field_7020.decode(new Uint8Array(arg0.getData()), arg0.getPos(), var2, 0, var1);
        arg0.setPos(arg0.getPos() + var3);
        return CP1252.method_139(var2);
    }

    // 854 obf: bootstrap.bcz.e
    // 854 obf: bootstrap.bcz._kd
    static ready(): boolean {
        return class_8.#field_7020.ready();
    }
}
