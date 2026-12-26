import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import type { Packet } from '../../../../bytepacking/Packet';
import { CP1252 } from '../../../../core/stringtools/CP1252';
import { Huffman } from './Huffman';

// 858 obf: bootstrap.cby.d
// 858 obf: bootstrap.cby
export class WordPack {
    // Candidate method: _bf = init
    // Candidate method: _xyy = decode
    // 858 obf: bootstrap.cby.a
    static #field_5202: typeof Huffman;

    private constructor() {}

    // 858 obf: bootstrap.cby.g
    // 858 obf: bootstrap.cby._bf
    static method_7(arg0: typeof Js5ResourceProvider, arg1: Js5ArchiveSettings, arg2: string): void {
        WordPack.#field_5202 = Huffman;
        WordPack.#field_5202.method_7(arg0, arg1, arg2);
        WordPack.#field_5202.ready();
    }

    // 858 obf: bootstrap.cby.c
    // 858 obf: bootstrap.cby._xyx
    static encode$1(arg0: Packet, arg1: string): number {
        if (!WordPack.#field_5202.ready()) {
            throw new Error('1823 ');
        }
        const var1 = arg0.getPos();
        const var2 = CP1252.encodeString(arg1);
        arg0.pSmart1or2(var2.length);
        const var3 = WordPack.#field_5202.encode$2(var2, 0, var2.length, new Uint8Array(arg0.getData()), arg0.getPos());
        arg0.setPos(arg0.getPos() + var3);
        return arg0.getPos() - var1;
    }

    // 858 obf: bootstrap.cby.b
    // 858 obf: bootstrap.cby._xyy
    static method_2709(arg0: Packet): string {
        if (!WordPack.#field_5202.ready()) {
            throw new Error('1824 ');
        }
        const var1 = arg0.gSmart1or2();
        const var2: number[] = [];
        const var3 = WordPack.#field_5202.decode(new Uint8Array(arg0.getData()), arg0.getPos(), var2, 0, var1);
        arg0.setPos(arg0.getPos() + var3);
        return CP1252.method_19(var2);
    }

    // 858 obf: bootstrap.cby.e
    // 858 obf: bootstrap.cby._jn
    static ready(): boolean {
        return WordPack.#field_5202.ready();
    }
}
