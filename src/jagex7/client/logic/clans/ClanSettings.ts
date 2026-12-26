import type { Packet } from '../../../bytepacking/Packet';
import type { Int64Parts } from '../../../bytepacking/Packet';
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';

// 855 obf: bootstrap.bny.c
const field_6167 = 500;
// 855 obf: bootstrap.bny.a
const field_6168 = 100;
// 855 obf: bootstrap.bny.b
const field_6169 = 6;

// 855 obf: bootstrap.bny
export class ClanSettings {
    // 855 obf: bootstrap.bny._vpr
    readonly field_3565: number;

    // 855 obf: bootstrap.bny._vps
    readonly field_3566: number;

    // 855 obf: bootstrap.bny._vpu
    readonly field_3567: number;

    // 855 obf: bootstrap.bny._vpv
    readonly field_3568: number;

    // 855 obf: bootstrap.bny._vpw
    readonly field_3569: number;

    // 855 obf: bootstrap.bny._vpx
    readonly field_3570: number;

    // 855 obf: bootstrap.bny._vpz
    readonly field_3571: number;

    // 855 obf: bootstrap.bny._vqa
    readonly field_3572: number;

    // 855 obf: bootstrap.bny._vqc
    readonly field_3573: number;

    // 855 obf: bootstrap.bny._vqd
    readonly field_3574: number;

    // 855 obf: bootstrap.bny._vqf
    readonly field_3575: number;

    // 855 obf: bootstrap.bny._vqg
    readonly field_3576: number;

    // 855 obf: bootstrap.bny._uwe
    readonly method_3453: () => number;

    // 855 obf: bootstrap.bny._uwg
    readonly method_3454: () => void;

    // 855 obf: bootstrap.bny._csu
    readonly method_2424: () => unknown;

    // 855 obf: bootstrap.bny._vqh
    readonly method_3455: () => number;

    // 855 obf: bootstrap.bny._vqi
    readonly method_3456: () => number;

    // 855 obf: bootstrap.bny._uwh
    readonly method_3457: () => boolean;

    // 855 obf: bootstrap.bny._uwi
    readonly method_3458: () => unknown;

    // 855 obf: bootstrap.bny._uwk
    readonly method_3459: () => unknown;

    // 855 obf: bootstrap.bny._vqk
    readonly method_3460: () => unknown;

    // 855 obf: bootstrap.bny._vql
    readonly method_3461: () => unknown;

    // 855 obf: bootstrap.bny._vqm
    readonly method_3462: () => number;

    // 855 obf: bootstrap.bny._vqn
    readonly method_3463: (arg0: number) => string | undefined;

    // 855 obf: bootstrap.bny._vqo
    readonly method_3464: (arg0: number) => number;

    // 855 obf: bootstrap.bny._vqq
    readonly method_3465: (arg0: number) => number;

    // 855 obf: bootstrap.bny._vqs
    readonly method_3466: (arg0: number, arg1: number, arg2: number) => number;

    // 855 obf: bootstrap.bny._vqu
    readonly method_3467: (arg0: number) => number;

    // 855 obf: bootstrap.bny._vqw
    readonly method_3468: (arg0: number) => boolean;

    // 855 obf: bootstrap.bny._vqx
    readonly method_3469: () => number;

    // 855 obf: bootstrap.bny._vqy
    readonly method_3470: () => number;

    // 855 obf: bootstrap.bny._vra
    readonly method_3471: () => number;

    // 855 obf: bootstrap.bny._vrc
    readonly method_3472: (arg0: number) => string | undefined;

    // 855 obf: bootstrap.bny._vre
    readonly method_3473: (arg0?: string) => number;

    // 855 obf: bootstrap.bny._vrg
    readonly method_3474: (arg0: string, arg1: number) => void;

    // 855 obf: bootstrap.bny._vrh
    readonly method_3475: (arg0: number) => void;

    // 855 obf: bootstrap.bny._vri
    readonly method_3476: (arg0?: string) => void;

    // 855 obf: bootstrap.bny._vrj
    readonly method_3477: (arg0: number) => void;

    // 855 obf: bootstrap.bny._vrl
    readonly method_3478: (arg0: number, arg1: number) => void;

    // 855 obf: bootstrap.bny._vrn
    readonly method_3479: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 855 obf: bootstrap.bny._vro
    readonly method_3480: (arg0: number, arg1: boolean) => void;

    // 855 obf: bootstrap.bny._vrp
    readonly method_3481: (arg0: unknown, arg1: number) => void;

    // 855 obf: bootstrap.bny._uwq
    readonly method_3482: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 855 obf: bootstrap.bny._vrq
    readonly method_3483: (arg0: number, arg1: number) => void;

    // 855 obf: bootstrap.bny._vrs
    readonly method_3484: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 855 obf: bootstrap.bny._lop
    readonly getVarValue: (arg0: {
        // 855 obf: bootstrap._bfd
        getID: () => number;

        // 855 obf: bootstrap._jch
        getDefaultValue: () => number;
    }) => number | Int64Parts;

    // 855 obf: bootstrap.bny._lox
    readonly getVarBitValue: (arg0: {
        // 855 obf: bootstrap._hh
        method_2914: (arg0: number | Int64Parts) => number;

        // 855 obf: bootstrap._hd
        method_2915: () => { getID: () => number; getDefaultValue: () => number };
    }) => unknown;

    // 855 obf: bootstrap.bny.<init>
    constructor(arg0?: Packet) {
        let method_7928: () => void;
        let var3 = 0;
        let var4: unknown = undefined;
        let var5 = 0;
        let var6 = 0;
        let var7: boolean;
        let var8: unknown;
        let var9: unknown;
        let var10: unknown;
        let var11: unknown;
        let var12 = 0;
        let var13: (string | undefined)[] = [];
        let var14: number[] = [];
        let var15: { field_2734: string | undefined; field_3577: number }[] | undefined = undefined;
        let var16: number[] = [];
        let var17: number[] = [];
        let var18: boolean[] = [];
        let var19 = -1;
        let var20 = -1;
        let var21 = 0;
        let var22: (string | undefined)[] = [];
        let var23: (number | Int64Parts)[] = [];
        this.field_3565 = 127;
        this.field_3566 = 126;
        this.field_3567 = 125;
        this.field_3568 = 100;
        this.field_3569 = 6;
        this.field_3570 = 5;
        this.field_3571 = 4;
        this.field_3572 = 3;
        this.field_3573 = 2;
        this.field_3574 = 1;
        this.field_3575 = 0;
        this.field_3576 = -1;
        this.method_3453 = (): number => {
            return var3;
        };
        this.method_3454 = (): void => {
            var3++;
        };
        this.method_2424 = () => var4;
        this.method_3455 = (): number => {
            return var5;
        };
        this.method_3456 = (): number => {
            return var6;
        };
        this.method_3457 = (): boolean => var7;
        this.method_3458 = () => var8;
        this.method_3459 = () => var9;
        this.method_3460 = () => var10;
        this.method_3461 = () => var11;
        this.method_3462 = (): number => var12;
        this.method_3463 = (arg0: number) => var13[arg0];
        this.method_3464 = (arg0: number): number => var14[arg0];
        this.method_3465 = (arg0: number): number => {
            if (var15 === undefined) {
                var15 = new Array<{ field_2734: string | undefined; field_3577: number }>(var12);
                for (let var1 = 0; var1 < var12; var1++) {
                    var15[var1] = {
                        field_2734: var13[var1],
                        field_3577: var1
                    };
                    if (var15[var1].field_2734 !== undefined) {
                        var15[var1].field_2734 = var15[var1].field_2734!.toLowerCase();
                    }
                }
                (
                    var15.sort as ((
                        arg0: (
                            arg0: {
                                // 855 obf: bootstrap._bds
                                field_2734: { localeCompare: (arg0: unknown) => unknown };
                            },
                            arg1: {
                                // 855 obf: bootstrap._bds
                                field_2734: unknown;
                            }
                        ) => unknown
                    ) => { field_2734: string | undefined; field_3577: number }[]) &
                        typeof var15.sort
                )((arg0, arg1) => {
                    return arg0.field_2734.localeCompare(arg1.field_2734);
                });
            }
            return var15[arg0].field_3577;
        };
        this.method_3466 = (arg0: number, arg1: number, arg2: number): number => {
            const var1 = arg2 === 31 ? -1 : (1 << (arg2 + 1)) - 1;
            return (var16[arg0] & var1) >>> arg1;
        };
        this.method_3467 = (arg0: number): number => var17[arg0];
        this.method_3468 = (arg0: number): boolean => var18[arg0];
        this.method_3469 = (): number => var19;
        this.method_3470 = (): number => var20;
        this.method_3471 = (): number => var21;
        this.method_3472 = (arg0: number) => var22[arg0];
        this.method_3473 = (arg0?: string): number => {
            if (arg0 === undefined || arg0 === '') {
                return -1;
            }
            for (let var1 = 0; var1 < var12; var1++) {
                if (var13[var1] === arg0) {
                    return var1;
                }
            }
            return -1;
        };
        this.method_3474 = (arg0: string, arg1: number): void => {
            if (arg0 === undefined || arg0 === '') {
                throw new Error();
            }
            var13[var12] = arg0;
            if (var19 === -1) {
                var19 = var12;
                var14[var12] = ChatRank.field_2767;
            } else {
                var14[var12] = ChatRank.field_3475;
            }
            var16[var12] = 0;
            var17[var12] = arg1;
            var18[var12] = false;
            var12++;
            var15 = undefined;
        };
        this.method_3475 = (arg0: number): void => {
            if (arg0 < 0 || arg0 >= var12) {
                throw new Error();
            }
            var12--;
            var15 = undefined;
            var13.splice(arg0, 1);
            var14.splice(arg0, 1);
            var16.splice(arg0, 1);
            var17.splice(arg0, 1);
            var18.splice(arg0, 1);
            method_7928();
        };
        this.method_3476 = (arg0?: string): void => {
            if (arg0 === undefined || arg0 === '') {
                throw new Error();
            }
            var22[var21] = arg0;
            var21++;
        };
        this.method_3477 = (arg0: number): void => {
            if (arg0 < 0 || arg0 >= var21) {
                throw new Error();
            }
            var21--;
            var22.splice(arg0, 1);
        };
        this.method_3478 = (arg0: number, arg1: number): void => {
            if (arg0 < 0 || arg0 >= var12) {
                throw new Error();
            }
            var14[arg0] = arg1;
            method_7928();
        };
        this.method_3479 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
            if (arg0 < 0 || arg0 >= var12) {
                throw new Error();
            }
            const var1 = (1 << arg2) - 1;
            const var2 = arg3 === 31 ? 0xffffffff : (1 << (arg3 + 1)) - 1;
            const var3 = var2 ^ var1;
            arg1 <<= arg2;
            arg1 &= var3;
            let var4 = var16[arg0];
            if ((var4 & var3) === arg1) {
                return;
            }
            var4 &= ~var3;
            var16[arg0] = var4 | arg1;
        };
        this.method_3480 = (arg0: number, arg1: boolean): void => {
            if (arg0 < 0 || arg0 >= var12) {
                throw new Error();
            }
            var18[arg0] = arg1;
        };
        this.method_3481 = (arg0: unknown, arg1: number): void => {
            var4 = arg0;
            var6 = arg1;
        };
        this.method_3482 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
            var7 = arg0;
            var8 = arg1;
            var9 = arg2;
            var10 = arg3;
            var11 = arg4;
        };
        this.method_3483 = (arg0: number, arg1: number): void => {
            var23[arg0] = arg1;
        };
        this.method_3484 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
            const var1 = (1 << arg2) - 1;
            const var2 = arg3 === 31 ? 0xffffffff : (1 << (arg3 + 1)) - 1;
            const var3 = var2 ^ var1;
            arg1 <<= arg2;
            arg1 &= var3;
            let var4 = var23[arg0];
            if (var4 === undefined) {
                var4 = 0;
            }
            (var4 as number) &= ~var3;
            var23[arg0] = (var4 as number) | arg1;
        };
        method_7928 = () => {
            if (var12 === 0) {
                var19 = -1;
                var20 = -1;
                return;
            }
            var19 = -1;
            var20 = -1;
            let var1 = 0;
            let var2 = var14[0];
            for (let var3 = 1; var3 < var12; var3++) {
                if (var14[var3] > var2) {
                    if (var2 === ChatRank.field_3468) {
                        var20 = var1;
                    }
                    var1 = var3;
                    var2 = var14[var3];
                } else if (var20 === -1 && var14[var3] === ChatRank.field_3468) {
                    var20 = var3;
                }
            }
            var19 = var1;
            if (var19 !== -1) {
                var14[var19] = ChatRank.field_2767;
            }
        };
        const method_7929 = (arg0: {
            // 855 obf: bootstrap._jeg
            g1: () => number;

            // 855 obf: bootstrap._jem
            g4: () => number;

            // 855 obf: bootstrap._jei
            method_142: () => number;

            // 855 obf: bootstrap._jfk
            method_661: () => unknown;

            // 855 obf: bootstrap._jeh
            method_145: () => number;

            // 855 obf: bootstrap._jer
            method_651: () => Int64Parts;
        }): void => {
            let var1_2: number | Int64Parts | undefined;

            const var2 = arg0.g1();
            if (var2 < 1 || var2 > field_6169) {
                {
                    throw new Error();
                }
            }
            const var3_2 = arg0.g1();
            if ((var3_2 & 1) !== 0) {
                {
                    throw new Error();
                }
            }
            if ((var3_2 & 2) === 0) {
                {
                    throw new Error();
                }
            }
            var3 = arg0.g4();
            var5 = arg0.g4();
            if (var2 <= 3 && var5 !== 0) {
                var5 += 16912800;
            }
            var12 = arg0.method_142();
            var21 = arg0.g1();
            var4 = arg0.method_661();
            if (var2 >= 4) {
                var6 = arg0.g4();
            } else {
                var6 = 0;
            }
            var7 = arg0.g1() === 1;
            var8 = arg0.method_145();
            var9 = arg0.method_145();
            var10 = arg0.method_145();
            var11 = arg0.method_145();
            if (var12 > 0) {
                var13 = new Array<string | undefined>(var12);
                var14 = new Array<number>(var12);
                var16 = new Array<number>(var12);
                var17 = new Array<number>(var12);
                var18 = new Array<boolean>(var12);
                for (let var4_2 = 0; var4_2 < var12; var4_2++) {
                    var13[var4_2] = arg0.method_661() as string | undefined;
                    if (var13[var4_2] === '') {
                        var13[var4_2] = undefined;
                    }
                    var14[var4_2] = arg0.method_145();
                    if (var2 >= 2) {
                        var16[var4_2] = arg0.g4();
                    } else {
                        var16[var4_2] = 0;
                    }
                    if (var2 >= 5) {
                        var17[var4_2] = arg0.method_142();
                    } else {
                        var17[var4_2] = 0;
                    }
                    if (var2 >= 6) {
                        var18[var4_2] = arg0.g1() === 1;
                    } else {
                        var18[var4_2] = false;
                    }
                }
                method_7928();
            }
            if (var21 > 0) {
                var22 = new Array<string | undefined>(var21);
                for (let var5_2 = 0; var5_2 < var21; var5_2++) {
                    var22[var5_2] = arg0.method_661() as string | undefined;
                    if (var22[var5_2] === '') {
                        var22[var5_2] = undefined;
                    }
                }
            }
            if (var2 >= 3) {
                let var6_2 = arg0.method_142();
                if (var6_2 > 0) {
                    var23 = [];
                    while (var6_2-- > 0) {
                        const var7_2 = arg0.g4();
                        const var8_2 = var7_2 & 0x3fffffff;
                        const var9_2 = var7_2 >>> 30;

                        if (var9_2 === 0) {
                            var1_2 = arg0.g4();
                        } else if (var9_2 === 1) {
                            var1_2 = arg0.method_651();
                        } else if (var9_2 === 2) {
                            var1_2 = arg0.method_661() as number | Int64Parts;
                        }

                        var23[var8_2] = var1_2!;
                    }
                }
            }
        };
        if (arg0 !== undefined) {
            method_7929(arg0);
        } else {
            throw new Error('1664 ');
        }
        const method_7930 = (arg0: {
            // 855 obf: bootstrap._bfd
            getID: () => number;

            // 855 obf: bootstrap._jch
            getDefaultValue: () => number;
        }) => {
            if (var23[arg0.getID()] === undefined) {
                return arg0.getDefaultValue();
            }
            return var23[arg0.getID()];
        };
        this.getVarValue = method_7930;
        this.getVarBitValue = (arg0: {
            // 855 obf: bootstrap._hh
            method_2914: (arg0: number | Int64Parts) => number;

            // 855 obf: bootstrap._hd
            method_2915: () => { getID: () => number; getDefaultValue: () => number };
        }) => arg0.method_2914(method_7930(arg0.method_2915()));
    }
}
