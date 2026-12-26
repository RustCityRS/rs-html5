import type { Packet } from '../bytepacking/Packet';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { class_108 } from './class_108';
import { CP1252 } from '../core/stringtools/CP1252';
import { Huffman } from '../game/runetek5/compression/huffman/Huffman';

// 831 obf: bootstrap.yq.c
// 831 obf: bootstrap.yq
export class class_133 {
    // 831 obf: bootstrap.yq.a
    static #field_7115: typeof Huffman;

    private constructor() {}

    // 831 obf: bootstrap.yq.e
    // 831 obf: bootstrap.yq._bg
    static method_21(arg0: typeof Js5ResourceProvider, arg1: class_108, arg2: string): void {
        class_133.#field_7115 = Huffman;
        class_133.#field_7115.method_21(arg0, arg1, arg2);
        class_133.#field_7115.ready();
    }

    // 831 obf: bootstrap.yq.d
    // 831 obf: bootstrap.yq._xvd
    static method_3968(arg0: Packet, arg1: string): number {
        if (!class_133.#field_7115.ready()) {
            throw new Error('940 ');
        }
        const var1 = arg0.getPos();
        const var2 = CP1252.method_199(arg1);
        arg0.method_216(var2.length);
        const var3 = class_133.#field_7115.method_3960(var2, 0, var2.length, new Uint8Array(arg0.getData()), arg0.getPos());
        arg0.setPos(arg0.getPos() + var3);
        return arg0.getPos() - var1;
    }

    // 831 obf: bootstrap.yq.b
    // 831 obf: bootstrap.yq._xvf
    static method_4002(arg0: Packet): string {
        if (!class_133.#field_7115.ready()) {
            throw new Error('941 ');
        }
        const var1 = arg0.method_232();
        const var2: number[] = [];
        const var3 = class_133.#field_7115.decode(new Uint8Array(arg0.getData()), arg0.getPos(), var2, 0, var1);
        arg0.setPos(arg0.getPos() + var3);
        return CP1252.method_200(var2);
    }

    // 831 obf: bootstrap.yq.g
    // 831 obf: bootstrap.yq._kb
    static ready(): boolean {
        return class_133.#field_7115.ready();
    }
}
