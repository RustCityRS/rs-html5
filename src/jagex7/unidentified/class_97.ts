import type { Packet } from '../bytepacking/Packet';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { class_25 } from './class_25';
import { CP1252 } from '../core/stringtools/CP1252';
import { Huffman } from '../game/runetek5/compression/huffman/Huffman';

// 789 obf: bootstrap.buk.d
// 789 obf: bootstrap.buk
export class class_97 {
    // 789 obf: bootstrap.buk.a
    static #field_6609: typeof Huffman;

    private constructor() {}

    // 789 obf: bootstrap.buk.e
    // 789 obf: bootstrap.buk._bi
    static method_27(arg0: typeof Js5ResourceProvider, arg1: class_25, arg2: string): void {
        class_97.#field_6609 = Huffman;
        class_97.#field_6609.method_27(arg0, arg1, arg2);
        class_97.#field_6609.ready();
    }

    // 789 obf: bootstrap.buk.c
    // 789 obf: bootstrap.buk._wso
    static method_3847(arg0: Packet, arg1: string): number {
        if (!class_97.#field_6609.ready()) {
            throw new Error('1360 ');
        }
        const var1 = arg0.getPos();
        const var2 = CP1252.method_267(arg1);
        arg0.method_282(var2.length);
        const var3 = class_97.#field_6609.method_3897(var2, 0, var2.length, new Uint8Array(arg0.getData()), arg0.getPos());
        arg0.setPos(arg0.getPos() + var3);
        return arg0.getPos() - var1;
    }

    // 789 obf: bootstrap.buk.b
    // 789 obf: bootstrap.buk._wsq
    static method_3898(arg0: Packet): string {
        if (!class_97.#field_6609.ready()) {
            throw new Error('1361 ');
        }
        const var1 = arg0.method_296();
        const var2: number[] = [];
        const var3 = class_97.#field_6609.decode(new Uint8Array(arg0.getData()), arg0.getPos(), var2, 0, var1);
        arg0.setPos(arg0.getPos() + var3);
        return CP1252.method_268(var2);
    }

    // 789 obf: bootstrap.buk.f
    // 789 obf: bootstrap.buk._jv
    static ready(): boolean {
        return class_97.#field_6609.ready();
    }
}
