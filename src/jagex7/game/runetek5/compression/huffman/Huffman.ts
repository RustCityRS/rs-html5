import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { class_86 } from '../../../../unidentified/class_86';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';

// 822 obf: bootstrap.pl.i
// 822 obf: bootstrap.pl
export class Huffman {
    // 822 obf: bootstrap.pl.k
    static #field_7038: typeof Js5ResourceProvider;

    // 822 obf: bootstrap.pl.d
    static #field_7039: class_86;

    // 822 obf: bootstrap.pl.b
    static #field_7040: string;

    // 822 obf: bootstrap.pl.j
    static #field_7041: number[];

    // 822 obf: bootstrap.pl.m
    static #field_7042: number[];

    // 822 obf: bootstrap.pl.e
    static #field_7043: number[];

    private constructor() {}

    // 822 obf: bootstrap.pl.c
    // 822 obf: bootstrap.pl._bg
    static method_1(arg0: typeof Js5ResourceProvider, arg1: class_86, arg2: string): void {
        Huffman.#field_7038 = arg0;
        Huffman.#field_7039 = arg1;
        Huffman.#field_7040 = arg2;
    }

    // 822 obf: bootstrap.pl._kb
    static ready(): boolean {
        let var1: number;

        if (Huffman.#field_7041 !== undefined) {
            return true;
        }
        if (!Huffman.#field_7038.method_144(Huffman.#field_7039)) {
            return false;
        }
        const index = Huffman.#field_7038.method_146(Huffman.#field_7039);
        if (index === null) return false;
        const var2 = index.method_1055(Huffman.#field_7040);
        const var3 = Huffman.#field_7038.getFile(Huffman.#field_7039, var2, 0, Js5FetchPriority.COPY);
        if (var3 === undefined) {
            throw new Error('1173 ');
        }
        if (var3 === null) {
            return false;
        }
        Huffman.#field_7042 = [];
        while (var3.getPos() < var3.getSize()) {
            Huffman.#field_7042.push(var3.g1());
        }
        const var4 = Huffman.#field_7042.length;
        Huffman.#field_7041 = new Array<number>(var4);
        Huffman.#field_7043 = [0];
        let var5 = 0;
        const var6: number[] = [];
        for (let var7 = 0; var7 <= 32; var7++) {
            var6[var7] = 0;
        }
        for (let var8 = 0; var8 < var4; var8++) {
            const var9 = Huffman.#field_7042[var8];
            if (var9 === 0) {
                continue;
            }
            const var10 = var6[var9];
            Huffman.#field_7041[var8] = var10;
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
                    if (Huffman.#field_7043[var16] === undefined || Huffman.#field_7043[var16] === 0) {
                        Huffman.#field_7043[var16] = var5;
                    }
                    var16 = Huffman.#field_7043[var16];
                } else {
                    var16++;
                }
                var17 >>>= 1;
            }
            Huffman.#field_7043[var16] = ~var8;
            if (var16 >= var5) {
                var5 = var16 + 1;
            }
        }
        for (let var19 = 0; var19 < var5; var19++) {
            if (Huffman.#field_7043[var19] === undefined) {
                Huffman.#field_7043[var19] = 0;
            }
        }
        return true;
    }

    // 822 obf: bootstrap.pl.h
    // 822 obf: bootstrap.pl._ljf
    static method_4037(arg0: number[] | Uint8Array, arg1: number, arg2: number): number {
        let var1 = 0;
        arg2 += arg1;
        for (; arg1 < arg2; arg1++) {
            var1 += Huffman.#field_7042[arg0[arg1]];
        }
        return (var1 + 7) >> 3;
    }

    // 822 obf: bootstrap.pl.g
    // 822 obf: bootstrap.pl._ljh
    static method_4038(arg0: number[] | Uint8Array, arg1: number, arg2: number, arg3: number[] | Uint8Array, arg4: number): number {
        let var1 = 0;
        let var2 = arg4 << 3;
        arg2 += arg1;
        let var3 = 0;
        for (; arg1 < arg2; arg1++) {
            var2 += var3;
            const var4 = arg0[arg1];
            const var5 = Huffman.#field_7041[var4];
            var3 = Huffman.#field_7042[var4];
            if (var5 === undefined) {
                throw new Error('1174 ' + var4);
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

    // 822 obf: bootstrap.pl.a
    // 822 obf: bootstrap.pl.decode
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
                var2 = Huffman.#field_7043[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_7043[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 64) !== 0) {
                var2 = Huffman.#field_7043[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_7043[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 32) !== 0) {
                var2 = Huffman.#field_7043[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_7043[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 16) !== 0) {
                var2 = Huffman.#field_7043[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_7043[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 8) !== 0) {
                var2 = Huffman.#field_7043[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_7043[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 4) !== 0) {
                var2 = Huffman.#field_7043[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_7043[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 2) !== 0) {
                var2 = Huffman.#field_7043[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_7043[var2]) < 0) {
                arg2[arg3++] = 255 & ~var1;
                if (arg3 >= arg4) {
                    break;
                }
                var2 = 0;
            }
            if ((var4 & 1) !== 0) {
                var2 = Huffman.#field_7043[var2];
            } else {
                var2++;
            }
            if ((var1 = Huffman.#field_7043[var2]) < 0) {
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
