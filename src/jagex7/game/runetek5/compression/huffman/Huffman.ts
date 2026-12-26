import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { class_139 } from '../../../../unidentified/class_139';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';

// 780 obf: bootstrap.bbw.e
// 780 obf: bootstrap.bbw
export class Huffman {
    // 780 obf: bootstrap.bbw.g
    static #field_5121: typeof Js5ResourceProvider;

    // 780 obf: bootstrap.bbw.c
    static #field_5122: class_139;

    // 780 obf: bootstrap.bbw.b
    static #field_5123: string;

    // 780 obf: bootstrap.bbw.f
    static #field_5124: number[];

    // 780 obf: bootstrap.bbw.k
    static #field_5125: number[];

    // 780 obf: bootstrap.bbw.d
    static #field_5126: number[];

    private constructor() {}

    // 780 obf: bootstrap.bbw.j
    // 780 obf: bootstrap.bbw._bi
    static method_7(arg0: typeof Js5ResourceProvider, arg1: class_139, arg2: string): void {
        Huffman.#field_5121 = arg0;
        Huffman.#field_5122 = arg1;
        Huffman.#field_5123 = arg2;
    }

    // 780 obf: bootstrap.bbw._ji
    static ready(): boolean {
        let var1: number;

        if (Huffman.#field_5124 !== undefined) {
            return true;
        }
        if (!Huffman.#field_5121.method_536(Huffman.#field_5122)) {
            return false;
        }
        const index = Huffman.#field_5121.method_537(Huffman.#field_5122);
        if (index === null) return false;
        const var2 = index.method_497(Huffman.#field_5123);
        const var3 = Huffman.#field_5121.getFile(Huffman.#field_5122, var2, 0, Js5FetchPriority.COPY);
        if (var3 === undefined) {
            throw new Error('1051 ');
        }
        if (var3 === null) {
            return false;
        }
        Huffman.#field_5125 = [];
        while (var3.getPos() < var3.getSize()) {
            Huffman.#field_5125.push(var3.g1());
        }
        const var4 = Huffman.#field_5125.length;
        Huffman.#field_5124 = new Array<number>(var4);
        Huffman.#field_5126 = [0];
        let var5 = 0;
        const var6: number[] = [];
        for (let var7 = 0; var7 <= 32; var7++) {
            var6[var7] = 0;
        }
        for (let var8 = 0; var8 < var4; var8++) {
            const var9 = Huffman.#field_5125[var8];
            if (var9 === 0) {
                continue;
            }
            const var10 = var6[var9];
            Huffman.#field_5124[var8] = var10;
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
                    if (Huffman.#field_5126[var16] === undefined || Huffman.#field_5126[var16] === 0) {
                        Huffman.#field_5126[var16] = var5;
                    }
                    var16 = Huffman.#field_5126[var16];
                } else {
                    var16++;
                }
                var17 >>>= 1;
            }
            Huffman.#field_5126[var16] = ~var8;
            if (var16 >= var5) {
                var5 = var16 + 1;
            }
        }
        for (let var19 = 0; var19 < var5; var19++) {
            if (Huffman.#field_5126[var19] === undefined) {
                Huffman.#field_5126[var19] = 0;
            }
        }
        return true;
    }

    // 780 obf: bootstrap.bbw.i
    // 780 obf: bootstrap.bbw._lau
    static method_1559(arg0: number[] | Uint8Array, arg1: number, arg2: number): number {
        let var1 = 0;
        arg2 += arg1;
        for (; arg1 < arg2; arg1++) {
            var1 += Huffman.#field_5125[arg0[arg1]];
        }
        return (var1 + 7) >> 3;
    }

    // 780 obf: bootstrap.bbw.h
    // 780 obf: bootstrap.bbw._law
    static method_1560(arg0: number[] | Uint8Array, arg1: number, arg2: number, arg3: number[] | Uint8Array, arg4: number): number {
        let var1 = 0;
        let var2 = arg4 << 3;
        arg2 += arg1;
        let var3 = 0;
        for (; arg1 < arg2; arg1++) {
            var2 += var3;
            const var4 = arg0[arg1];
            const var5 = Huffman.#field_5124[var4];
            var3 = Huffman.#field_5125[var4];
            if (var5 === undefined) {
                throw new Error('1052 ' + var4);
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

    // 780 obf: bootstrap.bbw.a
    // 780 obf: bootstrap.bbw.decode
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
                var2 = Huffman.#field_5126[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_5126[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 64) !== 0) {
                var2 = Huffman.#field_5126[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_5126[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 32) !== 0) {
                var2 = Huffman.#field_5126[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_5126[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 16) !== 0) {
                var2 = Huffman.#field_5126[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_5126[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 8) !== 0) {
                var2 = Huffman.#field_5126[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_5126[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 4) !== 0) {
                var2 = Huffman.#field_5126[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_5126[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 2) !== 0) {
                var2 = Huffman.#field_5126[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_5126[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 1) !== 0) {
                var2 = Huffman.#field_5126[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_5126[var2]) < 0) {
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
