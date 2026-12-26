import type { Packet } from '../../../bytepacking/Packet';
import type { Int64Parts } from '../../../bytepacking/Packet';
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';

// 822 obf: bootstrap.bva.c
const field_6517 = 500;
// 822 obf: bootstrap.bva.a
const field_6518 = 100;
// 822 obf: bootstrap.bva.b
const field_6519 = 6;

// 822 obf: bootstrap.bva
export class ClanSettings {
    // 822 obf: bootstrap.bva._vde
    readonly field_3950: number;

    // 822 obf: bootstrap.bva._vdg
    readonly field_3951: number;

    // 822 obf: bootstrap.bva._vdh
    readonly field_3952: number;

    // 822 obf: bootstrap.bva._vdj
    readonly field_3953: number;

    // 822 obf: bootstrap.bva._vdk
    readonly field_3954: number;

    // 822 obf: bootstrap.bva._vdl
    readonly field_3955: number;

    // 822 obf: bootstrap.bva._vdn
    readonly field_3956: number;

    // 822 obf: bootstrap.bva._vdp
    readonly field_3957: number;

    // 822 obf: bootstrap.bva._vdq
    readonly field_3958: number;

    // 822 obf: bootstrap.bva._vdr
    readonly field_3959: number;

    // 822 obf: bootstrap.bva._vdt
    readonly field_3960: number;

    // 822 obf: bootstrap.bva._vdu
    readonly field_3961: number;

    // 822 obf: bootstrap.bva._ujj
    readonly method_3418: () => number;

    // 822 obf: bootstrap.bva._ujk
    readonly method_3419: () => void;

    // 822 obf: bootstrap.bva._ctc
    readonly method_28: () => unknown;

    // 822 obf: bootstrap.bva._vdv
    readonly method_3753: () => number;

    // 822 obf: bootstrap.bva._vdw
    readonly method_3754: () => number;

    // 822 obf: bootstrap.bva._ujm
    readonly method_2186: () => boolean;

    // 822 obf: bootstrap.bva._ujn
    readonly method_2184: () => unknown;

    // 822 obf: bootstrap.bva._ujo
    readonly method_2183: () => unknown;

    // 822 obf: bootstrap.bva._vdy
    readonly method_2207: () => unknown;

    // 822 obf: bootstrap.bva._vea
    readonly method_2205: () => unknown;

    // 822 obf: bootstrap.bva._veb
    readonly method_2196: () => number;

    // 822 obf: bootstrap.bva._ved
    readonly method_2197: (arg0: number) => string | undefined;

    // 822 obf: bootstrap.bva._vef
    readonly method_2200: (arg0: number) => number;

    // 822 obf: bootstrap.bva._veh
    readonly method_2209: (arg0: number) => number;

    // 822 obf: bootstrap.bva._vej
    readonly method_2198: (arg0: number, arg1: number, arg2: number) => number;

    // 822 obf: bootstrap.bva._vel
    readonly method_2199: (arg0: number) => number;

    // 822 obf: bootstrap.bva._ven
    readonly method_2201: (arg0: number) => boolean;

    // 822 obf: bootstrap.bva._veo
    readonly method_2206: () => number;

    // 822 obf: bootstrap.bva._vep
    readonly method_2208: () => number;

    // 822 obf: bootstrap.bva._veq
    readonly method_2203: () => number;

    // 822 obf: bootstrap.bva._ver
    readonly method_2204: (arg0: number) => string | undefined;

    // 822 obf: bootstrap.bva._vet
    readonly method_2202: (arg0?: string) => number;

    // 822 obf: bootstrap.bva._veu
    readonly method_3755: (arg0: string, arg1: number) => void;

    // 822 obf: bootstrap.bva._vew
    readonly method_3756: (arg0: number) => void;

    // 822 obf: bootstrap.bva._vex
    readonly method_3757: (arg0?: string) => void;

    // 822 obf: bootstrap.bva._vez
    readonly method_3758: (arg0: number) => void;

    // 822 obf: bootstrap.bva._vfb
    readonly method_3759: (arg0: number, arg1: number) => void;

    // 822 obf: bootstrap.bva._vfc
    readonly method_3760: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 822 obf: bootstrap.bva._vfe
    readonly method_3761: (arg0: number, arg1: boolean) => void;

    // 822 obf: bootstrap.bva._vff
    readonly method_3762: (arg0: unknown, arg1: number) => void;

    // 822 obf: bootstrap.bva._ujt
    readonly method_3422: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 822 obf: bootstrap.bva._vfg
    readonly method_3763: (arg0: number, arg1: number) => void;

    // 822 obf: bootstrap.bva._vfh
    readonly method_3764: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 822 obf: bootstrap.bva._ljj
    readonly method_1698: (arg0: {
        // 822 obf: bootstrap._bfm
        getID: () => number;

        // 822 obf: bootstrap._iyr
        method_1568: () => number;
    }) => number | Int64Parts;

    // 822 obf: bootstrap.bva._ljp
    readonly method_1702: (arg0: {
        // 822 obf: bootstrap._hh
        method_1695: (arg0: number | Int64Parts) => number;

        // 822 obf: bootstrap._hc
        method_1696: () => { getID: () => number; method_1568: () => number };
    }) => unknown;

    // 822 obf: bootstrap.bva.<init>
    constructor(arg0?: Packet) {
        let method_7964: () => void;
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
        let var15: { field_1656: string | undefined; field_3510: number }[] | undefined = undefined;
        let var16: number[] = [];
        let var17: number[] = [];
        let var18: boolean[] = [];
        let var19 = -1;
        let var20 = -1;
        let var21 = 0;
        let var22: (string | undefined)[] = [];
        let var23: (number | Int64Parts)[] = [];
        this.field_3950 = 127;
        this.field_3951 = 126;
        this.field_3952 = 125;
        this.field_3953 = 100;
        this.field_3954 = 6;
        this.field_3955 = 5;
        this.field_3956 = 4;
        this.field_3957 = 3;
        this.field_3958 = 2;
        this.field_3959 = 1;
        this.field_3960 = 0;
        this.field_3961 = -1;
        this.method_3418 = (): number => {
            return var3;
        };
        this.method_3419 = (): void => {
            var3++;
        };
        this.method_28 = () => var4;
        this.method_3753 = (): number => {
            return var5;
        };
        this.method_3754 = (): number => {
            return var6;
        };
        this.method_2186 = (): boolean => var7;
        this.method_2184 = () => var8;
        this.method_2183 = () => var9;
        this.method_2207 = () => var10;
        this.method_2205 = () => var11;
        this.method_2196 = (): number => var12;
        this.method_2197 = (arg0: number) => var13[arg0];
        this.method_2200 = (arg0: number): number => var14[arg0];
        this.method_2209 = (arg0: number): number => {
            if (var15 === undefined) {
                var15 = new Array<{ field_1656: string | undefined; field_3510: number }>(var12);
                for (let var1 = 0; var1 < var12; var1++) {
                    var15[var1] = {
                        field_1656: var13[var1],
                        field_3510: var1
                    };
                    if (var15[var1].field_1656 !== undefined) {
                        var15[var1].field_1656 = var15[var1].field_1656!.toLowerCase();
                    }
                }
                (
                    var15.sort as ((
                        arg0: (
                            arg0: {
                                // 822 obf: bootstrap._beb
                                field_1656: { localeCompare: (arg0: unknown) => unknown };
                            },
                            arg1: {
                                // 822 obf: bootstrap._beb
                                field_1656: unknown;
                            }
                        ) => unknown
                    ) => { field_1656: string | undefined; field_3510: number }[]) &
                        typeof var15.sort
                )((arg0, arg1) => {
                    return arg0.field_1656.localeCompare(arg1.field_1656);
                });
            }
            return var15[arg0].field_3510;
        };
        this.method_2198 = (arg0: number, arg1: number, arg2: number): number => {
            const var1 = arg2 === 31 ? -1 : (1 << (arg2 + 1)) - 1;
            return (var16[arg0] & var1) >>> arg1;
        };
        this.method_2199 = (arg0: number): number => var17[arg0];
        this.method_2201 = (arg0: number): boolean => var18[arg0];
        this.method_2206 = (): number => var19;
        this.method_2208 = (): number => var20;
        this.method_2203 = (): number => var21;
        this.method_2204 = (arg0: number) => var22[arg0];
        this.method_2202 = (arg0?: string): number => {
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
        this.method_3755 = (arg0: string, arg1: number): void => {
            if (arg0 === undefined || arg0 === '') {
                throw new Error();
            }
            var13[var12] = arg0;
            if (var19 === -1) {
                var19 = var12;
                var14[var12] = ChatRank.field_2757;
            } else {
                var14[var12] = ChatRank.field_3948;
            }
            var16[var12] = 0;
            var17[var12] = arg1;
            var18[var12] = false;
            var12++;
            var15 = undefined;
        };
        this.method_3756 = (arg0: number): void => {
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
            method_7964();
        };
        this.method_3757 = (arg0?: string): void => {
            if (arg0 === undefined || arg0 === '') {
                throw new Error();
            }
            var22[var21] = arg0;
            var21++;
        };
        this.method_3758 = (arg0: number): void => {
            if (arg0 < 0 || arg0 >= var21) {
                throw new Error();
            }
            var21--;
            var22.splice(arg0, 1);
        };
        this.method_3759 = (arg0: number, arg1: number): void => {
            if (arg0 < 0 || arg0 >= var12) {
                throw new Error();
            }
            var14[arg0] = arg1;
            method_7964();
        };
        this.method_3760 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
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
        this.method_3761 = (arg0: number, arg1: boolean): void => {
            if (arg0 < 0 || arg0 >= var12) {
                throw new Error();
            }
            var18[arg0] = arg1;
        };
        this.method_3762 = (arg0: unknown, arg1: number): void => {
            var4 = arg0;
            var6 = arg1;
        };
        this.method_3422 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
            var7 = arg0;
            var8 = arg1;
            var9 = arg2;
            var10 = arg3;
            var11 = arg4;
        };
        this.method_3763 = (arg0: number, arg1: number): void => {
            var23[arg0] = arg1;
        };
        this.method_3764 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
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
        method_7964 = () => {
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
                    if (var2 === ChatRank.field_3940) {
                        var20 = var1;
                    }
                    var1 = var3;
                    var2 = var14[var3];
                } else if (var20 === -1 && var14[var3] === ChatRank.field_3940) {
                    var20 = var3;
                }
            }
            var19 = var1;
            if (var19 !== -1) {
                var14[var19] = ChatRank.field_2757;
            }
        };
        const method_7965 = (arg0: {
            // 822 obf: bootstrap._jao
            g1: () => number;

            // 822 obf: bootstrap._jaw
            g4: () => number;

            // 822 obf: bootstrap._jar
            method_116: () => number;

            // 822 obf: bootstrap._jbw
            method_841: () => unknown;

            // 822 obf: bootstrap._jap
            method_131: () => number;

            // 822 obf: bootstrap._jbc
            method_832: () => Int64Parts;
        }): void => {
            let var1_2: number | Int64Parts | undefined;

            const var2 = arg0.g1();
            if (var2 < 1 || var2 > field_6519) {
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
            var12 = arg0.method_116();
            var21 = arg0.g1();
            var4 = arg0.method_841();
            if (var2 >= 4) {
                var6 = arg0.g4();
            } else {
                var6 = 0;
            }
            var7 = arg0.g1() === 1;
            var8 = arg0.method_131();
            var9 = arg0.method_131();
            var10 = arg0.method_131();
            var11 = arg0.method_131();
            if (var12 > 0) {
                var13 = new Array<string | undefined>(var12);
                var14 = new Array<number>(var12);
                var16 = new Array<number>(var12);
                var17 = new Array<number>(var12);
                var18 = new Array<boolean>(var12);
                for (let var4_2 = 0; var4_2 < var12; var4_2++) {
                    var13[var4_2] = arg0.method_841() as string | undefined;
                    if (var13[var4_2] === '') {
                        var13[var4_2] = undefined;
                    }
                    var14[var4_2] = arg0.method_131();
                    if (var2 >= 2) {
                        var16[var4_2] = arg0.g4();
                    } else {
                        var16[var4_2] = 0;
                    }
                    if (var2 >= 5) {
                        var17[var4_2] = arg0.method_116();
                    } else {
                        var17[var4_2] = 0;
                    }
                    if (var2 >= 6) {
                        var18[var4_2] = arg0.g1() === 1;
                    } else {
                        var18[var4_2] = false;
                    }
                }
                method_7964();
            }
            if (var21 > 0) {
                var22 = new Array<string | undefined>(var21);
                for (let var5_2 = 0; var5_2 < var21; var5_2++) {
                    var22[var5_2] = arg0.method_841() as string | undefined;
                    if (var22[var5_2] === '') {
                        var22[var5_2] = undefined;
                    }
                }
            }
            if (var2 >= 3) {
                let var6_2 = arg0.method_116();
                if (var6_2 > 0) {
                    var23 = [];
                    while (var6_2-- > 0) {
                        const var7_2 = arg0.g4();
                        const var8_2 = var7_2 & 0x3fffffff;
                        const var9_2 = var7_2 >>> 30;

                        if (var9_2 === 0) {
                            var1_2 = arg0.g4();
                        } else if (var9_2 === 1) {
                            var1_2 = arg0.method_832();
                        } else if (var9_2 === 2) {
                            var1_2 = arg0.method_841() as number | Int64Parts;
                        }

                        var23[var8_2] = var1_2!;
                    }
                }
            }
        };
        if (arg0 !== undefined) {
            method_7965(arg0);
        } else {
            throw new Error('1594 ');
        }
        const method_7966 = (arg0: {
            // 822 obf: bootstrap._bfm
            getID: () => number;

            // 822 obf: bootstrap._iyr
            method_1568: () => number;
        }) => {
            if (var23[arg0.getID()] === undefined) {
                return arg0.method_1568();
            }
            return var23[arg0.getID()];
        };
        this.method_1698 = method_7966;
        this.method_1702 = (arg0: {
            // 822 obf: bootstrap._hh
            method_1695: (arg0: number | Int64Parts) => number;

            // 822 obf: bootstrap._hc
            method_1696: () => { getID: () => number; method_1568: () => number };
        }) => arg0.method_1695(method_7966(arg0.method_1696()));
    }
}
