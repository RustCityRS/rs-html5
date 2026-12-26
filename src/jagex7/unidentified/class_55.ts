import type { Packet } from '../bytepacking/Packet';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { class_86 } from './class_86';
import { CP1252 } from '../core/stringtools/CP1252';
import { Huffman } from '../game/runetek5/compression/huffman/Huffman';

// 822 obf: bootstrap.brt.b
// 822 obf: bootstrap.brt
export class class_55 {
    // 822 obf: bootstrap.brt.a
    static #field_7086: typeof Huffman;

    private constructor() {}

    // 822 obf: bootstrap.brt.e
    // 822 obf: bootstrap.brt._bg
    static method_1(arg0: typeof Js5ResourceProvider, arg1: class_86, arg2: string): void {
        class_55.#field_7086 = Huffman;
        class_55.#field_7086.method_1(arg0, arg1, arg2);
        class_55.#field_7086.ready();
    }

    // 822 obf: bootstrap.brt.d
    // 822 obf: bootstrap.brt._xkn
    static method_3918(arg0: Packet, arg1: string): number {
        if (!class_55.#field_7086.ready()) {
            throw new Error('1678 ');
        }
        const var1 = arg0.getPos();
        const var2 = CP1252.method_374(arg1);
        arg0.method_821(var2.length);
        const var3 = class_55.#field_7086.method_4038(var2, 0, var2.length, new Uint8Array(arg0.getData()), arg0.getPos());
        arg0.setPos(arg0.getPos() + var3);
        return arg0.getPos() - var1;
    }

    // 822 obf: bootstrap.brt.c
    // 822 obf: bootstrap.brt._xko
    static method_3411(arg0: Packet): string {
        if (!class_55.#field_7086.ready()) {
            throw new Error('1679 ');
        }
        const var1 = arg0.method_833();
        const var2: number[] = [];
        const var3 = class_55.#field_7086.decode(new Uint8Array(arg0.getData()), arg0.getPos(), var2, 0, var1);
        arg0.setPos(arg0.getPos() + var3);
        return CP1252.method_375(var2);
    }

    // 822 obf: bootstrap.brt.g
    // 822 obf: bootstrap.brt._kb
    static ready(): boolean {
        return class_55.#field_7086.ready();
    }
}
