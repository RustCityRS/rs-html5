import type { Packet } from '../bytepacking/Packet';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { class_139 } from './class_139';
import { CP1252 } from '../core/stringtools/CP1252';
import { Huffman } from '../game/runetek5/compression/huffman/Huffman';

// 780 obf: bootstrap.bwo.e
// 780 obf: bootstrap.bwo
export class class_96 {
    // 780 obf: bootstrap.bwo.b
    static #field_5128: typeof Huffman;

    private constructor() {}

    // 780 obf: bootstrap.bwo.f
    // 780 obf: bootstrap.bwo._bi
    static method_7(arg0: typeof Js5ResourceProvider, arg1: class_139, arg2: string): void {
        class_96.#field_5128 = Huffman;
        class_96.#field_5128.method_7(arg0, arg1, arg2);
        class_96.#field_5128.ready();
    }

    // 780 obf: bootstrap.bwo.d
    // 780 obf: bootstrap.bwo._wen
    static method_1561(arg0: Packet, arg1: string): number {
        if (!class_96.#field_5128.ready()) {
            throw new Error('1534 ');
        }
        const var1 = arg0.getPos();
        const var2 = CP1252.method_222(arg1);
        arg0.method_292(var2.length);
        const var3 = class_96.#field_5128.method_1560(var2, 0, var2.length, new Uint8Array(arg0.getData()), arg0.getPos());
        arg0.setPos(arg0.getPos() + var3);
        return arg0.getPos() - var1;
    }

    // 780 obf: bootstrap.bwo.a
    // 780 obf: bootstrap.bwo._weo
    static method_1562(arg0: Packet): string {
        if (!class_96.#field_5128.ready()) {
            throw new Error('1535 ');
        }
        const var1 = arg0.method_306();
        const var2: number[] = [];
        const var3 = class_96.#field_5128.decode(new Uint8Array(arg0.getData()), arg0.getPos(), var2, 0, var1);
        arg0.setPos(arg0.getPos() + var3);
        return CP1252.method_223(var2);
    }

    // 780 obf: bootstrap.bwo.c
    // 780 obf: bootstrap.bwo._ji
    static ready(): boolean {
        return class_96.#field_5128.ready();
    }
}
