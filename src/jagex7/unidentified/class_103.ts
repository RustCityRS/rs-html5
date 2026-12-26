import type { Packet } from '../bytepacking/Packet';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { class_136 } from './class_136';
import { CP1252 } from '../core/stringtools/CP1252';
import { Huffman } from '../game/runetek5/compression/huffman/Huffman';

// 783 obf: bootstrap.dw.e
// 783 obf: bootstrap.dw
export class class_103 {
    // 783 obf: bootstrap.dw.a
    static #field_6400: typeof Huffman;

    private constructor() {}

    // 783 obf: bootstrap.dw.f
    // 783 obf: bootstrap.dw._bg
    static method_1(arg0: typeof Js5ResourceProvider, arg1: class_136, arg2: string): void {
        class_103.#field_6400 = Huffman;
        class_103.#field_6400.method_1(arg0, arg1, arg2);
        class_103.#field_6400.ready();
    }

    // 783 obf: bootstrap.dw.c
    // 783 obf: bootstrap.dw._wfd
    static method_3471(arg0: Packet, arg1: string): number {
        if (!class_103.#field_6400.ready()) {
            throw new Error('1819 ');
        }
        const var1 = arg0.getPos();
        const var2 = CP1252.method_443(arg1);
        arg0.method_460(var2.length);
        const var3 = class_103.#field_6400.method_1753(var2, 0, var2.length, new Uint8Array(arg0.getData()), arg0.getPos());
        arg0.setPos(arg0.getPos() + var3);
        return arg0.getPos() - var1;
    }

    // 783 obf: bootstrap.dw.b
    // 783 obf: bootstrap.dw._wfe
    static method_3791(arg0: Packet): string {
        if (!class_103.#field_6400.ready()) {
            throw new Error('1820 ');
        }
        const var1 = arg0.method_473();
        const var2: number[] = [];
        const var3 = class_103.#field_6400.decode(new Uint8Array(arg0.getData()), arg0.getPos(), var2, 0, var1);
        arg0.setPos(arg0.getPos() + var3);
        return CP1252.method_444(var2);
    }

    // 783 obf: bootstrap.dw.d
    // 783 obf: bootstrap.dw._jo
    static ready(): boolean {
        return class_103.#field_6400.ready();
    }
}
