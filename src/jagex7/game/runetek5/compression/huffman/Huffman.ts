import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { class_65 } from '../../../../unidentified/class_65';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';

// 855 obf: bootstrap.on.i
// 855 obf: bootstrap.on
export class Huffman {
    // 855 obf: bootstrap.on.k
    static #field_6966: typeof Js5ResourceProvider;

    // 855 obf: bootstrap.on.d
    static #field_6967: class_65;

    // 855 obf: bootstrap.on.b
    static #field_6968: string;

    // 855 obf: bootstrap.on.j
    static #field_6969: number[];

    // 855 obf: bootstrap.on.m
    static #field_6970: number[];

    // 855 obf: bootstrap.on.e
    static #field_6971: number[];

    private constructor() {}

    // 855 obf: bootstrap.on.c
    // 855 obf: bootstrap.on._bg
    static method_1(arg0: typeof Js5ResourceProvider, arg1: class_65, arg2: string): void {
        Huffman.#field_6966 = arg0;
        Huffman.#field_6967 = arg1;
        Huffman.#field_6968 = arg2;
    }

    // 855 obf: bootstrap.on._jw
    static ready(): boolean {
        let var1: number;

        if (Huffman.#field_6969 !== undefined) {
            return true;
        }
        if (!Huffman.#field_6966.method_153(Huffman.#field_6967)) {
            return false;
        }
        const index = Huffman.#field_6966.method_155(Huffman.#field_6967);
        if (index === null) return false;
        const var2 = index.method_1554(Huffman.#field_6968);
        const var3 = Huffman.#field_6966.getFile(Huffman.#field_6967, var2, 0, Js5FetchPriority.COPY);
        if (var3 === undefined) {
            throw new Error('1228 ');
        }
        if (var3 === null) {
            return false;
        }
        Huffman.#field_6970 = [];
        while (var3.getPos() < var3.getSize()) {
            Huffman.#field_6970.push(var3.g1());
        }
        const var4 = Huffman.#field_6970.length;
        Huffman.#field_6969 = new Array<number>(var4);
        Huffman.#field_6971 = [0];
        let var5 = 0;
        const var6: number[] = [];
        for (let var7 = 0; var7 <= 32; var7++) {
            var6[var7] = 0;
        }
        for (let var8 = 0; var8 < var4; var8++) {
            const var9 = Huffman.#field_6970[var8];
            if (var9 === 0) {
                continue;
            }
            const var10 = var6[var9];
            Huffman.#field_6969[var8] = var10;
            const var11 = 1 << (32 - var9);

            if ((var10 & var11) !== 0) {
                var1 = var6[var9 - 1];
            } else {
                var1 = var10 | var11;
                for (let var12 = var9 - 1; var12 >= 1; var12--) {
                    const var13 = var6[var12];
                    if (var13 === var10) {
                        const var14 = 1 << (32 - var12);
                        if ((var13 & var14) !== 0) {
                            var6[var12] = var6[var12 - 1];
                            break;
                        } else {
                            var6[var12] = var13 | var14;
                        }
                    } else {
                        break;
                    }
                }
            }
            var6[var9] = var1;
            for (let var15 = var9 + 1; var15 <= 32; var15++) {
                if (var6[var15] === var10) {
                    var6[var15] = var1;
                }
            }
            let var16 = 0;
            let var17 = -0x80000000;
            for (let var18 = 0; var18 < var9; var18++) {
                if ((var10 & var17) !== 0) {
                    if (Huffman.#field_6971[var16] === undefined || Huffman.#field_6971[var16] === 0) {
                        Huffman.#field_6971[var16] = var5;
                    }
                    var16 = Huffman.#field_6971[var16];
                } else {
                    var16++;
                }
                var17 >>>= 1;
            }
            Huffman.#field_6971[var16] = ~var8;
            if (var16 >= var5) {
                var5 = var16 + 1;
            }
        }
        for (let var19 = 0; var19 < var5; var19++) {
            if (Huffman.#field_6971[var19] === undefined) {
                Huffman.#field_6971[var19] = 0;
            }
        }
        return true;
    }

    // 855 obf: bootstrap.on.h
    // 855 obf: bootstrap.on._lol
    static method_4008(arg0: number[] | Uint8Array, arg1: number, arg2: number): number {
        let var1 = 0;
        arg2 += arg1;
        for (; arg1 < arg2; arg1++) {
            var1 += Huffman.#field_6970[arg0[arg1]];
        }
        return (var1 + 7) >> 3;
    }

    // 855 obf: bootstrap.on.g
    // 855 obf: bootstrap.on._lon
    static method_4009(arg0: number[] | Uint8Array, arg1: number, arg2: number, arg3: number[] | Uint8Array, arg4: number): number {
        let var1 = 0;
        let var2 = arg4 << 3;
        arg2 += arg1;
        let var3 = 0;
        for (; arg1 < arg2; arg1++) {
            var2 += var3;
            const var4 = arg0[arg1];
            const var5 = Huffman.#field_6969[var4];
            var3 = Huffman.#field_6970[var4];
            if (var5 === undefined) {
                throw new Error('1229 ' + var4);
            }
            let var6 = var2 >> 3;
            let var7 = var2 & 7;
            var1 &= -var7 >> 31;
            const var8 = var6 + ((var7 + var3 - 1) >> 3);
            var7 += 24;
            arg3[var6] = 255 & (var1 |= var5 >>> var7);
            if (var6 >= var8) {
                continue;
            }
            var6++;
            var7 -= 8;
            arg3[var6] = 255 & (var1 = var5 >>> var7);
            if (var6 >= var8) {
                continue;
            }
            var6++;
            var7 -= 8;
            arg3[var6] = 255 & (var1 = var5 >>> var7);
            if (var6 >= var8) {
                continue;
            }
            var6++;
            var7 -= 8;
            arg3[var6] = 255 & (var1 = var5 >>> var7);
            if (var6 >= var8) {
                continue;
            }
            var6++;
            var7 -= 8;
            arg3[var6] = 255 & (var1 = var5 << -var7);
        }
        var2 += var3;
        return ((var2 + 7) >> 3) - arg4;
    }

    // 855 obf: bootstrap.on.a
    // 855 obf: bootstrap.on.decode
    static decode(arg0: number[] | Uint8Array, arg1: number, arg2: number[] | Uint8Array, arg3: number, arg4: number): number {
        let var1: number;

        if (arg4 === 0) {
            return 0;
        }
        let var2 = 0;
        arg4 += arg3;
        let var3: number;
        for (var3 = arg1; ; var3++) {
            const var4 = arg0[var3];

            if (var4 & 128) {
                var2 = Huffman.#field_6971[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_6971[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 64) !== 0) {
                var2 = Huffman.#field_6971[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_6971[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 32) !== 0) {
                var2 = Huffman.#field_6971[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_6971[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 16) !== 0) {
                var2 = Huffman.#field_6971[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_6971[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 8) !== 0) {
                var2 = Huffman.#field_6971[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_6971[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 4) !== 0) {
                var2 = Huffman.#field_6971[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_6971[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 2) !== 0) {
                var2 = Huffman.#field_6971[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_6971[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 1) !== 0) {
                var2 = Huffman.#field_6971[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_6971[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
        }
        return var3 + 1 - arg1;
    }
}
