import type { Packet } from '../../../bytepacking/Packet';
import type { Int64Parts } from '../../../bytepacking/Packet';
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';

// 831 obf: bootstrap.bhr.c
const field_5852 = 500;
// 831 obf: bootstrap.bhr.a
const field_5853 = 100;
// 831 obf: bootstrap.bhr.b
const field_5854 = 6;

// 831 obf: bootstrap.bhr
export class ClanSettings {
    // 831 obf: bootstrap.bhr._vnk
    readonly field_2710: number;

    // 831 obf: bootstrap.bhr._vnm
    readonly field_2711: number;

    // 831 obf: bootstrap.bhr._vnn
    readonly field_2712: number;

    // 831 obf: bootstrap.bhr._vno
    readonly field_2713: number;

    // 831 obf: bootstrap.bhr._vnq
    readonly field_2714: number;

    // 831 obf: bootstrap.bhr._vns
    readonly field_2715: number;

    // 831 obf: bootstrap.bhr._vnt
    readonly field_2716: number;

    // 831 obf: bootstrap.bhr._vnv
    readonly field_2717: number;

    // 831 obf: bootstrap.bhr._vnw
    readonly field_2718: number;

    // 831 obf: bootstrap.bhr._vnx
    readonly field_2719: number;

    // 831 obf: bootstrap.bhr._vny
    readonly field_2720: number;

    // 831 obf: bootstrap.bhr._voa
    readonly field_2721: number;

    // 831 obf: bootstrap.bhr._utp
    readonly method_2127: () => number;

    // 831 obf: bootstrap.bhr._utr
    readonly method_2128: () => void;

    // 831 obf: bootstrap.bhr._ctu
    readonly method_2059: () => unknown;

    // 831 obf: bootstrap.bhr._vob
    readonly method_2129: () => number;

    // 831 obf: bootstrap.bhr._voc
    readonly method_2130: () => number;

    // 831 obf: bootstrap.bhr._uts
    readonly method_2131: () => boolean;

    // 831 obf: bootstrap.bhr._utt
    readonly method_2132: () => unknown;

    // 831 obf: bootstrap.bhr._utv
    readonly method_2133: () => unknown;

    // 831 obf: bootstrap.bhr._voe
    readonly method_2134: () => unknown;

    // 831 obf: bootstrap.bhr._vog
    readonly method_2135: () => unknown;

    // 831 obf: bootstrap.bhr._voi
    readonly method_2136: () => number;

    // 831 obf: bootstrap.bhr._voj
    readonly method_2137: (arg0: number) => string | undefined;

    // 831 obf: bootstrap.bhr._vok
    readonly method_2138: (arg0: number) => number;

    // 831 obf: bootstrap.bhr._von
    readonly method_2139: (arg0: number) => number;

    // 831 obf: bootstrap.bhr._vop
    readonly method_2140: (arg0: number, arg1: number, arg2: number) => number;

    // 831 obf: bootstrap.bhr._voq
    readonly method_2141: (arg0: number) => number;

    // 831 obf: bootstrap.bhr._vor
    readonly method_2142: (arg0: number) => boolean;

    // 831 obf: bootstrap.bhr._vot
    readonly method_2143: () => number;

    // 831 obf: bootstrap.bhr._vou
    readonly method_2144: () => number;

    // 831 obf: bootstrap.bhr._vov
    readonly method_2145: () => number;

    // 831 obf: bootstrap.bhr._vow
    readonly method_2146: (arg0: number) => string | undefined;

    // 831 obf: bootstrap.bhr._voy
    readonly method_2147: (arg0?: string) => number;

    // 831 obf: bootstrap.bhr._vpa
    readonly method_2148: (arg0: string, arg1: number) => void;

    // 831 obf: bootstrap.bhr._vpc
    readonly method_2149: (arg0: number) => void;

    // 831 obf: bootstrap.bhr._vpe
    readonly method_2150: (arg0?: string) => void;

    // 831 obf: bootstrap.bhr._vpf
    readonly method_2151: (arg0: number) => void;

    // 831 obf: bootstrap.bhr._vph
    readonly method_2152: (arg0: number, arg1: number) => void;

    // 831 obf: bootstrap.bhr._vpi
    readonly method_2153: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 831 obf: bootstrap.bhr._vpk
    readonly method_2154: (arg0: number, arg1: boolean) => void;

    // 831 obf: bootstrap.bhr._vpl
    readonly method_2155: (arg0: unknown, arg1: number) => void;

    // 831 obf: bootstrap.bhr._uua
    readonly method_2156: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 831 obf: bootstrap.bhr._vpn
    readonly method_2157: (arg0: number, arg1: number) => void;

    // 831 obf: bootstrap.bhr._vpo
    readonly method_2158: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 831 obf: bootstrap.bhr._lpl
    readonly getVarValue: (arg0: {
        // 831 obf: bootstrap._bgb
        getID: () => number;

        // 831 obf: bootstrap._jem
        getDefaultValue: () => number;
    }) => number | Int64Parts;

    // 831 obf: bootstrap.bhr._lpt
    readonly getVarBitValue: (arg0: {
        // 831 obf: bootstrap._hh
        method_1592: (arg0: number | Int64Parts) => number;

        // 831 obf: bootstrap._hd
        method_1593: () => { getID: () => number; getDefaultValue: () => number };
    }) => unknown;

    // 831 obf: bootstrap.bhr.<init>
    constructor(arg0?: Packet) {
        let method_7850: () => void;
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
        let var15: { field_2258: string | undefined; field_2722: number }[] | undefined = undefined;
        let var16: number[] = [];
        let var17: number[] = [];
        let var18: boolean[] = [];
        let var19 = -1;
        let var20 = -1;
        let var21 = 0;
        let var22: (string | undefined)[] = [];
        let var23: (number | Int64Parts)[] = [];
        this.field_2710 = 127;
        this.field_2711 = 126;
        this.field_2712 = 125;
        this.field_2713 = 100;
        this.field_2714 = 6;
        this.field_2715 = 5;
        this.field_2716 = 4;
        this.field_2717 = 3;
        this.field_2718 = 2;
        this.field_2719 = 1;
        this.field_2720 = 0;
        this.field_2721 = -1;
        this.method_2127 = (): number => {
            return var3;
        };
        this.method_2128 = (): void => {
            var3++;
        };
        this.method_2059 = () => var4;
        this.method_2129 = (): number => {
            return var5;
        };
        this.method_2130 = (): number => {
            return var6;
        };
        this.method_2131 = (): boolean => var7;
        this.method_2132 = () => var8;
        this.method_2133 = () => var9;
        this.method_2134 = () => var10;
        this.method_2135 = () => var11;
        this.method_2136 = (): number => var12;
        this.method_2137 = (arg0: number) => var13[arg0];
        this.method_2138 = (arg0: number): number => var14[arg0];
        this.method_2139 = (arg0: number): number => {
            if (var15 === undefined) {
                var15 = new Array<{ field_2258: string | undefined; field_2722: number }>(var12);
                for (let var1 = 0; var1 < var12; var1++) {
                    var15[var1] = {
                        field_2258: var13[var1],
                        field_2722: var1
                    };
                    if (var15[var1].field_2258 !== undefined) {
                        var15[var1].field_2258 = var15[var1].field_2258!.toLowerCase();
                    }
                }
                (
                    var15.sort as ((
                        arg0: (
                            arg0: {
                                // 831 obf: bootstrap._bep
                                field_2258: { localeCompare: (arg0: unknown) => unknown };
                            },
                            arg1: {
                                // 831 obf: bootstrap._bep
                                field_2258: unknown;
                            }
                        ) => unknown
                    ) => { field_2258: string | undefined; field_2722: number }[]) &
                        typeof var15.sort
                )((arg0, arg1) => {
                    return arg0.field_2258.localeCompare(arg1.field_2258);
                });
            }
            return var15[arg0].field_2722;
        };
        this.method_2140 = (arg0: number, arg1: number, arg2: number): number => {
            const var1 = arg2 === 31 ? -1 : (1 << (arg2 + 1)) - 1;
            return (var16[arg0] & var1) >>> arg1;
        };
        this.method_2141 = (arg0: number): number => var17[arg0];
        this.method_2142 = (arg0: number): boolean => var18[arg0];
        this.method_2143 = (): number => var19;
        this.method_2144 = (): number => var20;
        this.method_2145 = (): number => var21;
        this.method_2146 = (arg0: number) => var22[arg0];
        this.method_2147 = (arg0?: string): number => {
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
        this.method_2148 = (arg0: string, arg1: number): void => {
            if (arg0 === undefined || arg0 === '') {
                throw new Error();
            }
            var13[var12] = arg0;
            if (var19 === -1) {
                var19 = var12;
                var14[var12] = ChatRank.field_2341;
            } else {
                var14[var12] = ChatRank.field_2350;
            }
            var16[var12] = 0;
            var17[var12] = arg1;
            var18[var12] = false;
            var12++;
            var15 = undefined;
        };
        this.method_2149 = (arg0: number): void => {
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
            method_7850();
        };
        this.method_2150 = (arg0?: string): void => {
            if (arg0 === undefined || arg0 === '') {
                throw new Error();
            }
            var22[var21] = arg0;
            var21++;
        };
        this.method_2151 = (arg0: number): void => {
            if (arg0 < 0 || arg0 >= var21) {
                throw new Error();
            }
            var21--;
            var22.splice(arg0, 1);
        };
        this.method_2152 = (arg0: number, arg1: number): void => {
            if (arg0 < 0 || arg0 >= var12) {
                throw new Error();
            }
            var14[arg0] = arg1;
            method_7850();
        };
        this.method_2153 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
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
        this.method_2154 = (arg0: number, arg1: boolean): void => {
            if (arg0 < 0 || arg0 >= var12) {
                throw new Error();
            }
            var18[arg0] = arg1;
        };
        this.method_2155 = (arg0: unknown, arg1: number): void => {
            var4 = arg0;
            var6 = arg1;
        };
        this.method_2156 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
            var7 = arg0;
            var8 = arg1;
            var9 = arg2;
            var10 = arg3;
            var11 = arg4;
        };
        this.method_2157 = (arg0: number, arg1: number): void => {
            var23[arg0] = arg1;
        };
        this.method_2158 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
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
        method_7850 = () => {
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
                    if (var2 === ChatRank.field_2342) {
                        var20 = var1;
                    }
                    var1 = var3;
                    var2 = var14[var3];
                } else if (var20 === -1 && var14[var3] === ChatRank.field_2342) {
                    var20 = var3;
                }
            }
            var19 = var1;
            if (var19 !== -1) {
                var14[var19] = ChatRank.field_2341;
            }
        };
        const method_7851 = (arg0: {
            // 831 obf: bootstrap._jgn
            g1: () => number;

            // 831 obf: bootstrap._jgs
            g4: () => number;

            // 831 obf: bootstrap._jgp
            method_226: () => number;

            // 831 obf: bootstrap._jhn
            method_241: () => unknown;

            // 831 obf: bootstrap._jgo
            method_225: () => number;

            // 831 obf: bootstrap._jgz
            method_231: () => Int64Parts;
        }): void => {
            let var1_2: number | Int64Parts | undefined;

            const var2 = arg0.g1();
            if (var2 < 1 || var2 > field_5854) {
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
            var12 = arg0.method_226();
            var21 = arg0.g1();
            var4 = arg0.method_241();
            if (var2 >= 4) {
                var6 = arg0.g4();
            } else {
                var6 = 0;
            }
            var7 = arg0.g1() === 1;
            var8 = arg0.method_225();
            var9 = arg0.method_225();
            var10 = arg0.method_225();
            var11 = arg0.method_225();
            if (var12 > 0) {
                var13 = new Array<string | undefined>(var12);
                var14 = new Array<number>(var12);
                var16 = new Array<number>(var12);
                var17 = new Array<number>(var12);
                var18 = new Array<boolean>(var12);
                for (let var4_2 = 0; var4_2 < var12; var4_2++) {
                    var13[var4_2] = arg0.method_241() as string | undefined;
                    if (var13[var4_2] === '') {
                        var13[var4_2] = undefined;
                    }
                    var14[var4_2] = arg0.method_225();
                    if (var2 >= 2) {
                        var16[var4_2] = arg0.g4();
                    } else {
                        var16[var4_2] = 0;
                    }
                    if (var2 >= 5) {
                        var17[var4_2] = arg0.method_226();
                    } else {
                        var17[var4_2] = 0;
                    }
                    if (var2 >= 6) {
                        var18[var4_2] = arg0.g1() === 1;
                    } else {
                        var18[var4_2] = false;
                    }
                }
                method_7850();
            }
            if (var21 > 0) {
                var22 = new Array<string | undefined>(var21);
                for (let var5_2 = 0; var5_2 < var21; var5_2++) {
                    var22[var5_2] = arg0.method_241() as string | undefined;
                    if (var22[var5_2] === '') {
                        var22[var5_2] = undefined;
                    }
                }
            }
            if (var2 >= 3) {
                let var6_2 = arg0.method_226();
                if (var6_2 > 0) {
                    var23 = [];
                    while (var6_2-- > 0) {
                        const var7_2 = arg0.g4();
                        const var8_2 = var7_2 & 0x3fffffff;
                        const var9_2 = var7_2 >>> 30;

                        if (var9_2 === 0) {
                            var1_2 = arg0.g4();
                        } else if (var9_2 === 1) {
                            var1_2 = arg0.method_231();
                        } else if (var9_2 === 2) {
                            var1_2 = arg0.method_241() as number | Int64Parts;
                        }

                        var23[var8_2] = var1_2!;
                    }
                }
            }
        };
        if (arg0 !== undefined) {
            method_7851(arg0);
        } else {
            throw new Error('856 ');
        }
        const method_7852 = (arg0: {
            // 831 obf: bootstrap._bgb
            getID: () => number;

            // 831 obf: bootstrap._jem
            getDefaultValue: () => number;
        }) => {
            if (var23[arg0.getID()] === undefined) {
                return arg0.getDefaultValue();
            }
            return var23[arg0.getID()];
        };
        this.getVarValue = method_7852;
        this.getVarBitValue = (arg0: {
            // 831 obf: bootstrap._hh
            method_1592: (arg0: number | Int64Parts) => number;

            // 831 obf: bootstrap._hd
            method_1593: () => { getID: () => number; getDefaultValue: () => number };
        }) => arg0.method_1592(method_7852(arg0.method_1593()));
    }
}
