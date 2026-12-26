import type { Packet } from '../../../bytepacking/Packet';
import type { Int64Parts } from '../../../bytepacking/Packet';
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';

// 854 obf: bootstrap.cab.c
const field_6262 = 500;
// 854 obf: bootstrap.cab.a
const field_6263 = 100;
// 854 obf: bootstrap.cab.b
const field_6264 = 6;

// 854 obf: bootstrap.cab
export class ClanSettings {
    // 854 obf: bootstrap.cab._vqa
    readonly field_3637: number;

    // 854 obf: bootstrap.cab._vqb
    readonly field_3638: number;

    // 854 obf: bootstrap.cab._vqd
    readonly field_3639: number;

    // 854 obf: bootstrap.cab._vqf
    readonly field_3640: number;

    // 854 obf: bootstrap.cab._vqh
    readonly field_3641: number;

    // 854 obf: bootstrap.cab._vqj
    readonly field_3642: number;

    // 854 obf: bootstrap.cab._vqk
    readonly field_3643: number;

    // 854 obf: bootstrap.cab._vqm
    readonly field_3644: number;

    // 854 obf: bootstrap.cab._vqo
    readonly field_3645: number;

    // 854 obf: bootstrap.cab._vqp
    readonly field_3646: number;

    // 854 obf: bootstrap.cab._vqr
    readonly field_3647: number;

    // 854 obf: bootstrap.cab._vqt
    readonly field_3648: number;

    // 854 obf: bootstrap.cab._uwh
    readonly method_109: () => number;

    // 854 obf: bootstrap.cab._uwi
    readonly method_110: () => void;

    // 854 obf: bootstrap.cab._cth
    readonly method_2344: () => unknown;

    // 854 obf: bootstrap.cab._vqv
    readonly method_3324: () => number;

    // 854 obf: bootstrap.cab._vqx
    readonly method_3325: () => number;

    // 854 obf: bootstrap.cab._uwk
    readonly method_3198: () => boolean;

    // 854 obf: bootstrap.cab._uwm
    readonly method_3197: () => unknown;

    // 854 obf: bootstrap.cab._uwo
    readonly method_3196: () => unknown;

    // 854 obf: bootstrap.cab._vqz
    readonly method_3215: () => unknown;

    // 854 obf: bootstrap.cab._vra
    readonly method_3213: () => unknown;

    // 854 obf: bootstrap.cab._vrb
    readonly method_3204: () => number;

    // 854 obf: bootstrap.cab._vrd
    readonly method_3205: (arg0: number) => string | undefined;

    // 854 obf: bootstrap.cab._vrf
    readonly method_3208: (arg0: number) => number;

    // 854 obf: bootstrap.cab._vrg
    readonly method_3217: (arg0: number) => number;

    // 854 obf: bootstrap.cab._vri
    readonly method_3206: (arg0: number, arg1: number, arg2: number) => number;

    // 854 obf: bootstrap.cab._vrk
    readonly method_3207: (arg0: number) => number;

    // 854 obf: bootstrap.cab._vrm
    readonly method_3209: (arg0: number) => boolean;

    // 854 obf: bootstrap.cab._vrn
    readonly method_3214: () => number;

    // 854 obf: bootstrap.cab._vro
    readonly method_3216: () => number;

    // 854 obf: bootstrap.cab._vrp
    readonly method_3211: () => number;

    // 854 obf: bootstrap.cab._vrq
    readonly method_3212: (arg0: number) => string | undefined;

    // 854 obf: bootstrap.cab._vrs
    readonly method_3210: (arg0?: string) => number;

    // 854 obf: bootstrap.cab._vrt
    readonly method_2073: (arg0: string, arg1: number) => void;

    // 854 obf: bootstrap.cab._vrv
    readonly method_2075: (arg0: number) => void;

    // 854 obf: bootstrap.cab._vrw
    readonly method_2081: (arg0?: string) => void;

    // 854 obf: bootstrap.cab._vrx
    readonly method_2074: (arg0: number) => void;

    // 854 obf: bootstrap.cab._vrz
    readonly method_2076: (arg0: number, arg1: number) => void;

    // 854 obf: bootstrap.cab._vsa
    readonly method_2077: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 854 obf: bootstrap.cab._vsb
    readonly method_2078: (arg0: number, arg1: boolean) => void;

    // 854 obf: bootstrap.cab._vsd
    readonly method_2082: (arg0: unknown, arg1: number) => void;

    // 854 obf: bootstrap.cab._uwu
    readonly method_105: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 854 obf: bootstrap.cab._vse
    readonly method_2079: (arg0: number, arg1: number) => void;

    // 854 obf: bootstrap.cab._vsg
    readonly method_2083: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 854 obf: bootstrap.cab._loe
    readonly getVarValue: (arg0: {
        // 854 obf: bootstrap._bfe
        getID: () => number;

        // 854 obf: bootstrap._jcg
        getDefaultValue: () => number;
    }) => number | Int64Parts;

    // 854 obf: bootstrap.cab._lok
    readonly getVarBitValue: (arg0: {
        // 854 obf: bootstrap._hl
        method_2790: (arg0: number | Int64Parts) => number;

        // 854 obf: bootstrap._hf
        method_2791: () => { getID: () => number; getDefaultValue: () => number };
    }) => unknown;

    // 854 obf: bootstrap.cab.<init>
    constructor(arg0?: Packet) {
        let method_7916: () => void;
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
        let var15: { field_59: string | undefined; field_3649: number }[] | undefined = undefined;
        let var16: number[] = [];
        let var17: number[] = [];
        let var18: boolean[] = [];
        let var19 = -1;
        let var20 = -1;
        let var21 = 0;
        let var22: (string | undefined)[] = [];
        let var23: (number | Int64Parts)[] = [];
        this.field_3637 = 127;
        this.field_3638 = 126;
        this.field_3639 = 125;
        this.field_3640 = 100;
        this.field_3641 = 6;
        this.field_3642 = 5;
        this.field_3643 = 4;
        this.field_3644 = 3;
        this.field_3645 = 2;
        this.field_3646 = 1;
        this.field_3647 = 0;
        this.field_3648 = -1;
        this.method_109 = (): number => {
            return var3;
        };
        this.method_110 = (): void => {
            var3++;
        };
        this.method_2344 = () => var4;
        this.method_3324 = (): number => {
            return var5;
        };
        this.method_3325 = (): number => {
            return var6;
        };
        this.method_3198 = (): boolean => var7;
        this.method_3197 = () => var8;
        this.method_3196 = () => var9;
        this.method_3215 = () => var10;
        this.method_3213 = () => var11;
        this.method_3204 = (): number => var12;
        this.method_3205 = (arg0: number) => var13[arg0];
        this.method_3208 = (arg0: number): number => var14[arg0];
        this.method_3217 = (arg0: number): number => {
            if (var15 === undefined) {
                var15 = new Array<{ field_59: string | undefined; field_3649: number }>(var12);
                for (let var1 = 0; var1 < var12; var1++) {
                    var15[var1] = {
                        field_59: var13[var1],
                        field_3649: var1
                    };
                    if (var15[var1].field_59 !== undefined) {
                        var15[var1].field_59 = var15[var1].field_59!.toLowerCase();
                    }
                }
                (
                    var15.sort as ((
                        arg0: (
                            arg0: {
                                // 854 obf: bootstrap._bdv
                                field_59: { localeCompare: (arg0: unknown) => unknown };
                            },
                            arg1: {
                                // 854 obf: bootstrap._bdv
                                field_59: unknown;
                            }
                        ) => unknown
                    ) => { field_59: string | undefined; field_3649: number }[]) &
                        typeof var15.sort
                )((arg0, arg1) => {
                    return arg0.field_59.localeCompare(arg1.field_59);
                });
            }
            return var15[arg0].field_3649;
        };
        this.method_3206 = (arg0: number, arg1: number, arg2: number): number => {
            const var1 = arg2 === 31 ? -1 : (1 << (arg2 + 1)) - 1;
            return (var16[arg0] & var1) >>> arg1;
        };
        this.method_3207 = (arg0: number): number => var17[arg0];
        this.method_3209 = (arg0: number): boolean => var18[arg0];
        this.method_3214 = (): number => var19;
        this.method_3216 = (): number => var20;
        this.method_3211 = (): number => var21;
        this.method_3212 = (arg0: number) => var22[arg0];
        this.method_3210 = (arg0?: string): number => {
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
        this.method_2073 = (arg0: string, arg1: number): void => {
            if (arg0 === undefined || arg0 === '') {
                throw new Error();
            }
            var13[var12] = arg0;
            if (var19 === -1) {
                var19 = var12;
                var14[var12] = ChatRank.field_2615;
            } else {
                var14[var12] = ChatRank.field_3635;
            }
            var16[var12] = 0;
            var17[var12] = arg1;
            var18[var12] = false;
            var12++;
            var15 = undefined;
        };
        this.method_2075 = (arg0: number): void => {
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
            method_7916();
        };
        this.method_2081 = (arg0?: string): void => {
            if (arg0 === undefined || arg0 === '') {
                throw new Error();
            }
            var22[var21] = arg0;
            var21++;
        };
        this.method_2074 = (arg0: number): void => {
            if (arg0 < 0 || arg0 >= var21) {
                throw new Error();
            }
            var21--;
            var22.splice(arg0, 1);
        };
        this.method_2076 = (arg0: number, arg1: number): void => {
            if (arg0 < 0 || arg0 >= var12) {
                throw new Error();
            }
            var14[arg0] = arg1;
            method_7916();
        };
        this.method_2077 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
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
        this.method_2078 = (arg0: number, arg1: boolean): void => {
            if (arg0 < 0 || arg0 >= var12) {
                throw new Error();
            }
            var18[arg0] = arg1;
        };
        this.method_2082 = (arg0: unknown, arg1: number): void => {
            var4 = arg0;
            var6 = arg1;
        };
        this.method_105 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
            var7 = arg0;
            var8 = arg1;
            var9 = arg2;
            var10 = arg3;
            var11 = arg4;
        };
        this.method_2079 = (arg0: number, arg1: number): void => {
            var23[arg0] = arg1;
        };
        this.method_2083 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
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
        method_7916 = () => {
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
                    if (var2 === ChatRank.field_3628) {
                        var20 = var1;
                    }
                    var1 = var3;
                    var2 = var14[var3];
                } else if (var20 === -1 && var14[var3] === ChatRank.field_3628) {
                    var20 = var3;
                }
            }
            var19 = var1;
            if (var19 !== -1) {
                var14[var19] = ChatRank.field_2615;
            }
        };
        const method_7917 = (arg0: {
            // 854 obf: bootstrap._jef
            g1: () => number;

            // 854 obf: bootstrap._jen
            g4: () => number;

            // 854 obf: bootstrap._jeh
            method_112: () => number;

            // 854 obf: bootstrap._jfj
            method_111: () => unknown;

            // 854 obf: bootstrap._jeg
            method_113: () => number;

            // 854 obf: bootstrap._jet
            method_114: () => Int64Parts;
        }): void => {
            let var1_2: number | Int64Parts | undefined;

            const var2 = arg0.g1();
            if (var2 < 1 || var2 > field_6264) {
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
            var12 = arg0.method_112();
            var21 = arg0.g1();
            var4 = arg0.method_111();
            if (var2 >= 4) {
                var6 = arg0.g4();
            } else {
                var6 = 0;
            }
            var7 = arg0.g1() === 1;
            var8 = arg0.method_113();
            var9 = arg0.method_113();
            var10 = arg0.method_113();
            var11 = arg0.method_113();
            if (var12 > 0) {
                var13 = new Array<string | undefined>(var12);
                var14 = new Array<number>(var12);
                var16 = new Array<number>(var12);
                var17 = new Array<number>(var12);
                var18 = new Array<boolean>(var12);
                for (let var4_2 = 0; var4_2 < var12; var4_2++) {
                    var13[var4_2] = arg0.method_111() as string | undefined;
                    if (var13[var4_2] === '') {
                        var13[var4_2] = undefined;
                    }
                    var14[var4_2] = arg0.method_113();
                    if (var2 >= 2) {
                        var16[var4_2] = arg0.g4();
                    } else {
                        var16[var4_2] = 0;
                    }
                    if (var2 >= 5) {
                        var17[var4_2] = arg0.method_112();
                    } else {
                        var17[var4_2] = 0;
                    }
                    if (var2 >= 6) {
                        var18[var4_2] = arg0.g1() === 1;
                    } else {
                        var18[var4_2] = false;
                    }
                }
                method_7916();
            }
            if (var21 > 0) {
                var22 = new Array<string | undefined>(var21);
                for (let var5_2 = 0; var5_2 < var21; var5_2++) {
                    var22[var5_2] = arg0.method_111() as string | undefined;
                    if (var22[var5_2] === '') {
                        var22[var5_2] = undefined;
                    }
                }
            }
            if (var2 >= 3) {
                let var6_2 = arg0.method_112();
                if (var6_2 > 0) {
                    var23 = [];
                    while (var6_2-- > 0) {
                        const var7_2 = arg0.g4();
                        const var8_2 = var7_2 & 0x3fffffff;
                        const var9_2 = var7_2 >>> 30;

                        if (var9_2 === 0) {
                            var1_2 = arg0.g4();
                        } else if (var9_2 === 1) {
                            var1_2 = arg0.method_114();
                        } else if (var9_2 === 2) {
                            var1_2 = arg0.method_111() as number | Int64Parts;
                        }

                        var23[var8_2] = var1_2!;
                    }
                }
            }
        };
        if (arg0 !== undefined) {
            method_7917(arg0);
        } else {
            throw new Error('1873 ');
        }
        const method_7918 = (arg0: {
            // 854 obf: bootstrap._bfe
            getID: () => number;

            // 854 obf: bootstrap._jcg
            getDefaultValue: () => number;
        }) => {
            if (var23[arg0.getID()] === undefined) {
                return arg0.getDefaultValue();
            }
            return var23[arg0.getID()];
        };
        this.getVarValue = method_7918;
        this.getVarBitValue = (arg0: {
            // 854 obf: bootstrap._hl
            method_2790: (arg0: number | Int64Parts) => number;

            // 854 obf: bootstrap._hf
            method_2791: () => { getID: () => number; getDefaultValue: () => number };
        }) => arg0.method_2790(method_7918(arg0.method_2791()));
    }
}
