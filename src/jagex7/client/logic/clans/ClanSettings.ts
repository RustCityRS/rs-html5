import type { Packet, Int64Parts } from '../../../bytepacking/Packet';
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';

// 858 obf: bootstrap.bwy.c
const field_4218 = 500;
// 858 obf: bootstrap.bwy.a
const field_4219 = 100;
// 858 obf: bootstrap.bwy.b
const field_4220 = 6;

// 858 obf: bootstrap.bwy
export class ClanSettings {
    // 858 obf: bootstrap.bwy._voz
    readonly field_1823: number;

    // 858 obf: bootstrap.bwy._vpb
    readonly field_1824: number;

    // 858 obf: bootstrap.bwy._vpd
    readonly field_1825: number;

    // 858 obf: bootstrap.bwy._vpe
    readonly field_1826: number;

    // 858 obf: bootstrap.bwy._vpg
    readonly field_1827: number;

    // 858 obf: bootstrap.bwy._vph
    readonly field_1828: number;

    // 858 obf: bootstrap.bwy._vpi
    readonly field_1829: number;

    // 858 obf: bootstrap.bwy._vpj
    readonly field_1830: number;

    // 858 obf: bootstrap.bwy._vpl
    readonly field_1831: number;

    // 858 obf: bootstrap.bwy._vpm
    readonly field_1832: number;

    // 858 obf: bootstrap.bwy._vpn
    readonly field_1833: number;

    // 858 obf: bootstrap.bwy._vpp
    readonly field_1834: number;

    // 858 obf: bootstrap.bwy._uuq
    readonly method_2119: () => number;

    // 858 obf: bootstrap.bwy._uur
    readonly method_2120: () => void;

    // 858 obf: bootstrap.bwy._ctp
    readonly getClanName: () => string | undefined;

    // 858 obf: bootstrap.bwy._vpr
    readonly method_2121: () => number;

    // 858 obf: bootstrap.bwy._vps
    readonly method_2122: () => number;

    // 858 obf: bootstrap.bwy._uut
    readonly getAllowUnaffined: () => boolean;

    // 858 obf: bootstrap.bwy._uuu
    readonly getRankTalk: () => number;

    // 858 obf: bootstrap.bwy._uuv
    readonly getRankKick: () => number;

    // 858 obf: bootstrap.bwy._vpu
    readonly getRankLootShare: () => number;

    // 858 obf: bootstrap.bwy._vpv
    readonly getCoinShare: () => number;

    // 858 obf: bootstrap.bwy._vpw
    readonly getAffinedCount: () => number;

    // 858 obf: bootstrap.bwy._vpy
    readonly getAffinedDisplayName: (arg0: number) => string | undefined;

    // 858 obf: bootstrap.bwy._vpz
    readonly getAffinedRank: (arg0: number) => number;

    // 858 obf: bootstrap.bwy._vqa
    readonly getSortedAffinedSlot: (arg0: number) => number;

    // 858 obf: bootstrap.bwy._vqb
    readonly getAffinedExtraInfo: (arg0: number, arg1: number, arg2: number) => number;

    // 858 obf: bootstrap.bwy._vqc
    readonly getAffinedJoinRuneDay: (arg0: number) => number;

    // 858 obf: bootstrap.bwy._vqd
    readonly getAffinedMuted: (arg0: number) => boolean;

    // 858 obf: bootstrap.bwy._vqf
    readonly getCurrentOwnerSlot: () => number;

    // 858 obf: bootstrap.bwy._vqg
    readonly getReplacementOwner: () => number;

    // 858 obf: bootstrap.bwy._vqh
    readonly getBannedCount: () => number;

    // 858 obf: bootstrap.bwy._vqj
    readonly getBannedDisplayName: (arg0: number) => string | undefined;

    // 858 obf: bootstrap.bwy._vqk
    readonly getAffinedSlot: (arg0?: string) => number;

    // 858 obf: bootstrap.bwy._vqm
    readonly method_2123: (arg0: string, arg1: number) => void;

    // 858 obf: bootstrap.bwy._vqo
    readonly method_2124: (arg0: number) => void;

    // 858 obf: bootstrap.bwy._vqp
    readonly method_2125: (arg0?: string) => void;

    // 858 obf: bootstrap.bwy._vqr
    readonly method_2126: (arg0: number) => void;

    // 858 obf: bootstrap.bwy._vqs
    readonly method_2127: (arg0: number, arg1: number) => void;

    // 858 obf: bootstrap.bwy._vqt
    readonly method_2128: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 858 obf: bootstrap.bwy._vqu
    readonly method_2129: (arg0: number, arg1: boolean) => void;

    // 858 obf: bootstrap.bwy._vqv
    readonly method_2130: (arg0: string, arg1: number) => void;

    // 858 obf: bootstrap.bwy._uva
    readonly method_2131: (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number) => void;

    // 858 obf: bootstrap.bwy._vqx
    readonly method_2132: (arg0: number, arg1: number) => void;

    // 858 obf: bootstrap.bwy._vqy
    readonly method_2133: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 858 obf: bootstrap.bwy._loi
    readonly getVarValue: (arg0: {
        // 858 obf: bootstrap._bfv
        getID: () => number;

        // 858 obf: bootstrap._jcd
        getDefaultValue: () => number;
    }) => number | Int64Parts | string;

    // 858 obf: bootstrap.bwy._lop
    readonly getVarBitValue: (arg0: {
        // 858 obf: bootstrap._hc
        getVarbitValue: (arg0: number | Int64Parts | string) => number;

        // 858 obf: bootstrap._gx
        getBaseVar: () => { getID: () => number; getDefaultValue: () => number };
    }) => unknown;

    // 858 obf: bootstrap.bwy.<init>
    constructor(arg0?: Packet) {
        let method_6631: () => void;
        let var3 = 0;
        let var4: string | undefined = undefined;
        let var5 = 0;
        let var6 = 0;
        let var7: boolean;
        let var8: number;
        let var9: number;
        let var10: number;
        let var11: number;
        let var12 = 0;
        let var13: (string | undefined)[] = [];
        let var14: number[] = [];
        let var15: { field_1587: string | undefined; field_1835: number }[] | undefined = undefined;
        let var16: number[] = [];
        let var17: number[] = [];
        let var18: boolean[] = [];
        let var19 = -1;
        let var20 = -1;
        let var21 = 0;
        let var22: (string | undefined)[] = [];
        let var23: (number | Int64Parts | string)[] = [];
        this.field_1823 = 127;
        this.field_1824 = 126;
        this.field_1825 = 125;
        this.field_1826 = 100;
        this.field_1827 = 6;
        this.field_1828 = 5;
        this.field_1829 = 4;
        this.field_1830 = 3;
        this.field_1831 = 2;
        this.field_1832 = 1;
        this.field_1833 = 0;
        this.field_1834 = -1;
        this.method_2119 = (): number => {
            return var3;
        };
        this.method_2120 = (): void => {
            var3++;
        };
        this.getClanName = () => var4;
        this.method_2121 = (): number => {
            return var5;
        };
        this.method_2122 = (): number => {
            return var6;
        };
        this.getAllowUnaffined = (): boolean => var7;
        this.getRankTalk = (): number => var8;
        this.getRankKick = (): number => var9;
        this.getRankLootShare = (): number => var10;
        this.getCoinShare = (): number => var11;
        this.getAffinedCount = (): number => var12;
        this.getAffinedDisplayName = (arg0: number) => var13[arg0];
        this.getAffinedRank = (arg0: number): number => var14[arg0];
        this.getSortedAffinedSlot = (arg0: number): number => {
            if (var15 === undefined) {
                var15 = new Array<{ field_1587: string | undefined; field_1835: number }>(var12);
                for (let var1 = 0; var1 < var12; var1++) {
                    var15[var1] = {
                        field_1587: var13[var1],
                        field_1835: var1
                    };
                    if (var15[var1].field_1587 !== undefined) {
                        var15[var1].field_1587 = var15[var1].field_1587!.toLowerCase();
                    }
                }
                (
                    var15.sort as ((
                        arg0: (
                            arg0: {
                                // 858 obf: bootstrap._bef
                                field_1587: { localeCompare: (arg0: unknown) => unknown };
                            },
                            arg1: {
                                // 858 obf: bootstrap._bef
                                field_1587: unknown;
                            }
                        ) => unknown
                    ) => { field_1587: string | undefined; field_1835: number }[]) &
                        typeof var15.sort
                )((arg0, arg1) => {
                    return arg0.field_1587.localeCompare(arg1.field_1587);
                });
            }
            return var15[arg0].field_1835;
        };
        this.getAffinedExtraInfo = (arg0: number, arg1: number, arg2: number): number => {
            const var1 = arg2 === 31 ? -1 : (1 << (arg2 + 1)) - 1;
            return (var16[arg0] & var1) >>> arg1;
        };
        this.getAffinedJoinRuneDay = (arg0: number): number => var17[arg0];
        this.getAffinedMuted = (arg0: number): boolean => var18[arg0];
        this.getCurrentOwnerSlot = (): number => var19;
        this.getReplacementOwner = (): number => var20;
        this.getBannedCount = (): number => var21;
        this.getBannedDisplayName = (arg0: number) => var22[arg0];
        this.getAffinedSlot = (arg0?: string): number => {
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
        this.method_2123 = (arg0: string, arg1: number): void => {
            if (arg0 === undefined || arg0 === '') {
                throw new Error();
            }
            var13[var12] = arg0;
            if (var19 === -1) {
                var19 = var12;
                var14[var12] = ChatRank.OWNER;
            } else {
                var14[var12] = ChatRank._not;
            }
            var16[var12] = 0;
            var17[var12] = arg1;
            var18[var12] = false;
            var12++;
            var15 = undefined;
        };
        this.method_2124 = (arg0: number): void => {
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
            method_6631();
        };
        this.method_2125 = (arg0?: string): void => {
            if (arg0 === undefined || arg0 === '') {
                throw new Error();
            }
            var22[var21] = arg0;
            var21++;
        };
        this.method_2126 = (arg0: number): void => {
            if (arg0 < 0 || arg0 >= var21) {
                throw new Error();
            }
            var21--;
            var22.splice(arg0, 1);
        };
        this.method_2127 = (arg0: number, arg1: number): void => {
            if (arg0 < 0 || arg0 >= var12) {
                throw new Error();
            }
            var14[arg0] = arg1;
            method_6631();
        };
        this.method_2128 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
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
        this.method_2129 = (arg0: number, arg1: boolean): void => {
            if (arg0 < 0 || arg0 >= var12) {
                throw new Error();
            }
            var18[arg0] = arg1;
        };
        this.method_2130 = (arg0: string, arg1: number): void => {
            var4 = arg0;
            var6 = arg1;
        };
        this.method_2131 = (arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void => {
            var7 = arg0;
            var8 = arg1;
            var9 = arg2;
            var10 = arg3;
            var11 = arg4;
        };
        this.method_2132 = (arg0: number, arg1: number): void => {
            var23[arg0] = arg1;
        };
        this.method_2133 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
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
        method_6631 = () => {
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
                    if (var2 === ChatRank.field_1814) {
                        var20 = var1;
                    }
                    var1 = var3;
                    var2 = var14[var3];
                } else if (var20 === -1 && var14[var3] === ChatRank.field_1814) {
                    var20 = var3;
                }
            }
            var19 = var1;
            if (var19 !== -1) {
                var14[var19] = ChatRank.OWNER;
            }
        };
        const method_6632 = (arg0: Packet): void => {
            let var1_2: number | Int64Parts | string | undefined;

            const var2 = arg0.g1();
            if (var2 < 1 || var2 > field_4220) {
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
            var12 = arg0.g2();
            var21 = arg0.g1();
            var4 = arg0.gjstr();
            if (var2 >= 4) {
                var6 = arg0.g4();
            } else {
                var6 = 0;
            }
            var7 = arg0.g1() === 1;
            var8 = arg0.g1s();
            var9 = arg0.g1s();
            var10 = arg0.g1s();
            var11 = arg0.g1s();
            if (var12 > 0) {
                var13 = new Array<string | undefined>(var12);
                var14 = new Array<number>(var12);
                var16 = new Array<number>(var12);
                var17 = new Array<number>(var12);
                var18 = new Array<boolean>(var12);
                for (let var4_2 = 0; var4_2 < var12; var4_2++) {
                    var13[var4_2] = arg0.gjstr();
                    if (var13[var4_2] === '') {
                        var13[var4_2] = undefined;
                    }
                    var14[var4_2] = arg0.g1s();
                    if (var2 >= 2) {
                        var16[var4_2] = arg0.g4();
                    } else {
                        var16[var4_2] = 0;
                    }
                    if (var2 >= 5) {
                        var17[var4_2] = arg0.g2();
                    } else {
                        var17[var4_2] = 0;
                    }
                    if (var2 >= 6) {
                        var18[var4_2] = arg0.g1() === 1;
                    } else {
                        var18[var4_2] = false;
                    }
                }
                method_6631();
            }
            if (var21 > 0) {
                var22 = new Array<string | undefined>(var21);
                for (let var5_2 = 0; var5_2 < var21; var5_2++) {
                    var22[var5_2] = arg0.gjstr();
                    if (var22[var5_2] === '') {
                        var22[var5_2] = undefined;
                    }
                }
            }
            if (var2 >= 3) {
                let var6_2 = arg0.g2();
                if (var6_2 > 0) {
                    var23 = [];
                    while (var6_2-- > 0) {
                        const var7_2 = arg0.g4();
                        const var8_2 = var7_2 & 0x3fffffff;
                        const var9_2 = var7_2 >>> 30;

                        if (var9_2 === 0) {
                            var1_2 = arg0.g4();
                        } else if (var9_2 === 1) {
                            var1_2 = arg0.g8();
                        } else if (var9_2 === 2) {
                            var1_2 = arg0.gjstr();
                        }

                        var23[var8_2] = var1_2!;
                    }
                }
            }
        };
        if (arg0 !== undefined) {
            method_6632(arg0);
        } else {
            throw new Error('1739 ');
        }
        const method_6633 = (arg0: {
            // 858 obf: bootstrap._bfv
            getID: () => number;

            // 858 obf: bootstrap._jcd
            getDefaultValue: () => number;
        }) => {
            if (var23[arg0.getID()] === undefined) {
                return arg0.getDefaultValue();
            }
            return var23[arg0.getID()];
        };
        this.getVarValue = method_6633;
        this.getVarBitValue = (arg0: {
            // 858 obf: bootstrap._hc
            getVarbitValue: (arg0: number | Int64Parts | string) => number;

            // 858 obf: bootstrap._gx
            getBaseVar: () => { getID: () => number; getDefaultValue: () => number };
        }) => arg0.getVarbitValue(method_6633(arg0.getBaseVar()));
    }
}
