import type { Packet } from '../../../bytepacking/Packet';
import type { Int64Parts } from '../../../bytepacking/Packet';
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';

// 780 obf: bootstrap.gx.c
const field_6298 = 500;
// 780 obf: bootstrap.gx.a
const field_6299 = 100;
// 780 obf: bootstrap.gx.b
const field_6300 = 6;

// 780 obf: bootstrap.gx
export class ClanSettings {
    // 780 obf: bootstrap.gx._tig
    readonly method_2811: () => number;

    // 780 obf: bootstrap.gx._tii
    readonly method_2812: () => void;

    // 780 obf: bootstrap.gx._crv
    readonly method_2813: () => unknown;

    // 780 obf: bootstrap.gx._ubg
    readonly method_3602: () => number;

    // 780 obf: bootstrap.gx._ubi
    readonly method_3603: () => number;

    // 780 obf: bootstrap.gx._tij
    readonly method_2814: () => boolean;

    // 780 obf: bootstrap.gx._til
    readonly method_2815: () => unknown;

    // 780 obf: bootstrap.gx._tin
    readonly method_2816: () => unknown;

    // 780 obf: bootstrap.gx._ubj
    readonly method_3604: () => unknown;

    // 780 obf: bootstrap.gx._ubk
    readonly method_3605: () => unknown;

    // 780 obf: bootstrap.gx._ubl
    readonly method_3606: () => number;

    // 780 obf: bootstrap.gx._ubm
    readonly method_3607: (arg0: number) => string | undefined;

    // 780 obf: bootstrap.gx._ubn
    readonly method_3608: (arg0: number) => number;

    // 780 obf: bootstrap.gx._ubo
    readonly method_3609: (arg0: number) => number;

    // 780 obf: bootstrap.gx._ubq
    readonly method_3610: (arg0: number, arg1: number, arg2: number) => number;

    // 780 obf: bootstrap.gx._ubr
    readonly method_3611: (arg0: number) => number;

    // 780 obf: bootstrap.gx._ubs
    readonly method_3612: (arg0: number) => boolean;

    // 780 obf: bootstrap.gx._ubu
    readonly method_3613: () => number;

    // 780 obf: bootstrap.gx._ubw
    readonly method_3614: () => number;

    // 780 obf: bootstrap.gx._uby
    readonly method_3615: () => number;

    // 780 obf: bootstrap.gx._uca
    readonly method_3616: (arg0: number) => string | undefined;

    // 780 obf: bootstrap.gx._ucb
    readonly method_3617: (arg0?: string) => number;

    // 780 obf: bootstrap.gx._ucd
    readonly method_3618: (arg0: string, arg1: number) => void;

    // 780 obf: bootstrap.gx._uce
    readonly method_3619: (arg0: number) => void;

    // 780 obf: bootstrap.gx._ucg
    readonly method_3620: (arg0?: string) => void;

    // 780 obf: bootstrap.gx._uch
    readonly method_3621: (arg0: number) => void;

    // 780 obf: bootstrap.gx._ucj
    readonly method_3622: (arg0: number, arg1: number) => void;

    // 780 obf: bootstrap.gx._uck
    readonly method_3623: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 780 obf: bootstrap.gx._ucm
    readonly method_3624: (arg0: number, arg1: boolean) => void;

    // 780 obf: bootstrap.gx._uco
    readonly method_3625: (arg0: unknown, arg1: number) => void;

    // 780 obf: bootstrap.gx._tit
    readonly method_2820: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 780 obf: bootstrap.gx._ucq
    readonly method_3626: (arg0: number, arg1: number) => void;

    // 780 obf: bootstrap.gx._ucs
    readonly method_3627: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 780 obf: bootstrap.gx._lax
    readonly method_1976: (arg0: {
        // 780 obf: bootstrap._bfj
        getID: () => number;

        // 780 obf: bootstrap._irj
        method_1873: () => number;
    }) => number | Int64Parts;

    // 780 obf: bootstrap.gx._lbc
    readonly method_1974: (arg0: {
        method_2225: (arg0: number | Int64Parts) => number;
        method_2224: () => { getID: () => number; method_1873: () => number };
    }) => unknown;

    // 780 obf: bootstrap.gx.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('1451 ');
        }
        let var1 = 0;
        let var2: unknown = undefined;
        let var3 = 0;
        let var4 = 0;
        let var5: boolean;
        let var6: unknown;
        let var7: unknown;
        let var8: unknown;
        let var9: unknown;
        let var10 = 0;
        let var11: (string | undefined)[] = [];
        let var12: number[] = [];
        let var13: { field_3148: number; field_3144: string | undefined }[] | undefined = undefined;
        let var14: number[] = [];
        let var15: number[] = [];
        let var16: boolean[] = [];
        let var17 = -1;
        let var18 = -1;
        let var19 = 0;
        let var20: (string | undefined)[] = [];
        let var21: (number | Int64Parts)[] = [];
        const method_7675 = () => {
            if (var10 === 0) {
                var17 = -1;
                var18 = -1;
                return;
            }
            var17 = -1;
            var18 = -1;
            let var1 = 0;
            let var2 = var12[0];
            for (let var3 = 1; var3 < var10; var3++) {
                if (var12[var3] > var2) {
                    if (var2 === ChatRank.field_3860) {
                        var18 = var1;
                    }
                    var1 = var3;
                    var2 = var12[var3];
                } else if (var18 === -1 && var12[var3] === ChatRank.field_3860) {
                    var18 = var3;
                }
            }
            var17 = var1;
            if (var17 !== -1) {
                var12[var17] = ChatRank.field_3666;
            }
        };
        const method_7676 = (arg0: {
            // 780 obf: bootstrap._itl
            g1: () => number;

            // 780 obf: bootstrap._itu
            g4: () => number;

            // 780 obf: bootstrap._ito
            method_69: () => number;

            // 780 obf: bootstrap._iur
            method_315: () => unknown;

            // 780 obf: bootstrap._itm
            method_70: () => number;

            // 780 obf: bootstrap._itx
            method_305: () => Int64Parts;
        }): void => {
            let var1_2: number | Int64Parts | undefined;

            const var2_2 = arg0.g1();
            if (var2_2 < 1 || var2_2 > field_6300) {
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
            var1 = arg0.g4();
            var3 = arg0.g4();
            if (var2_2 <= 3 && var3 !== 0) {
                var3 += 16912800;
            }
            var10 = arg0.method_69();
            var19 = arg0.g1();
            var2 = arg0.method_315();
            if (var2_2 >= 4) {
                var4 = arg0.g4();
            } else {
                var4 = 0;
            }
            var5 = arg0.g1() === 1;
            var6 = arg0.method_70();
            var7 = arg0.method_70();
            var8 = arg0.method_70();
            var9 = arg0.method_70();
            if (var10 > 0) {
                var11 = new Array<string | undefined>(var10);
                var12 = new Array<number>(var10);
                var14 = new Array<number>(var10);
                var15 = new Array<number>(var10);
                var16 = new Array<boolean>(var10);
                for (let var4_2 = 0; var4_2 < var10; var4_2++) {
                    var11[var4_2] = arg0.method_315() as string | undefined;
                    if (var11[var4_2] === '') {
                        var11[var4_2] = undefined;
                    }
                    var12[var4_2] = arg0.method_70();
                    if (var2_2 >= 2) {
                        var14[var4_2] = arg0.g4();
                    } else {
                        var14[var4_2] = 0;
                    }
                    if (var2_2 >= 5) {
                        var15[var4_2] = arg0.method_69();
                    } else {
                        var15[var4_2] = 0;
                    }
                    if (var2_2 >= 6) {
                        var16[var4_2] = arg0.g1() === 1;
                    } else {
                        var16[var4_2] = false;
                    }
                }
                method_7675();
            }
            if (var19 > 0) {
                var20 = new Array<string | undefined>(var19);
                for (let var5_2 = 0; var5_2 < var19; var5_2++) {
                    var20[var5_2] = arg0.method_315() as string | undefined;
                    if (var20[var5_2] === '') {
                        var20[var5_2] = undefined;
                    }
                }
            }
            if (var2_2 >= 3) {
                let var6_2 = arg0.method_69();
                if (var6_2 > 0) {
                    var21 = [];
                    while (var6_2-- > 0) {
                        const var7_2 = arg0.g4();
                        const var8_2 = var7_2 & 0x3fffffff;
                        const var9_2 = var7_2 >>> 30;

                        if (var9_2 === 0) {
                            var1_2 = arg0.g4();
                        } else if (var9_2 === 1) {
                            var1_2 = arg0.method_305();
                        } else if (var9_2 === 2) {
                            var1_2 = arg0.method_315() as number | Int64Parts;
                        }

                        var21[var8_2] = var1_2!;
                    }
                }
            }
        };

        method_7676(arg0);

        const method_7677 = (arg0: {
            // 780 obf: bootstrap._bfj
            getID: () => number;

            // 780 obf: bootstrap._irj
            method_1873: () => number;
        }) => {
            if (var21[arg0.getID()] === undefined) {
                return arg0.method_1873();
            }
            return var21[arg0.getID()];
        };
        this.method_2811 = () => {
            return var1;
        };
        this.method_2812 = () => {
            var1++;
        };
        this.method_2813 = () => {
            return var2;
        };
        this.method_3602 = () => {
            return var3;
        };
        this.method_3603 = () => {
            return var4;
        };
        this.method_2814 = () => {
            return var5;
        };
        this.method_2815 = () => {
            return var6;
        };
        this.method_2816 = () => {
            return var7;
        };
        this.method_3604 = () => {
            return var8;
        };
        this.method_3605 = () => {
            return var9;
        };
        this.method_3606 = () => {
            return var10;
        };
        this.method_3607 = (arg0: number) => {
            return var11[arg0];
        };
        this.method_3608 = (arg0: number) => {
            return var12[arg0];
        };
        this.method_3609 = (arg0: number) => {
            if (var13 === undefined) {
                var13 = new Array<{ field_3148: number; field_3144: string | undefined }>(var10);
                for (let var1 = 0; var1 < var10; var1++) {
                    var13[var1] = {
                        field_3144: var11[var1],
                        field_3148: var1
                    };
                }
                (
                    var13.sort as ((
                        arg0: (
                            arg0: {
                                // 780 obf: bootstrap._bee
                                field_3144: { localeCompare: (arg0: unknown) => unknown };
                            },
                            arg1: {
                                // 780 obf: bootstrap._bee
                                field_3144: unknown;
                            }
                        ) => unknown
                    ) => { field_3148: number; field_3144: string | undefined }[]) &
                        typeof var13.sort
                )((arg0, arg1) => {
                    return arg0.field_3144.localeCompare(arg1.field_3144);
                });
            }
            return var13[arg0].field_3148;
        };
        this.method_3610 = (arg0: number, arg1: number, arg2: number) => {
            const var1 = arg2 === 31 ? -1 : (1 << (arg2 + 1)) - 1;
            return (var14[arg0] & var1) >>> arg1;
        };
        this.method_3611 = (arg0: number) => {
            return var15[arg0];
        };
        this.method_3612 = (arg0: number) => {
            return var16[arg0];
        };
        this.method_3613 = () => {
            return var17;
        };
        this.method_3614 = () => {
            return var18;
        };
        this.method_3615 = () => {
            return var19;
        };
        this.method_3616 = (arg0: number) => {
            return var20[arg0];
        };
        this.method_3617 = (arg0?: string) => {
            if (arg0 === undefined || arg0 === '') {
                return -1;
            }
            for (let var1 = 0; var1 < var10; var1++) {
                if (var11[var1] === arg0) {
                    return var1;
                }
            }
            return -1;
        };
        this.method_3618 = (arg0: string, arg1: number) => {
            if (arg0 === undefined || arg0 === '') {
                throw new Error();
            }
            var11[var10] = arg0;
            if (var17 === -1) {
                var17 = var10;
                var12[var10] = ChatRank.field_3666;
            } else {
                var12[var10] = ChatRank.field_3868;
            }
            var14[var10] = 0;
            var15[var10] = arg1;
            var16[var10] = false;
            var10++;
            var13 = undefined;
        };
        this.method_3619 = (arg0: number) => {
            if (arg0 < 0 || arg0 >= var10) {
                throw new Error();
            }
            var10--;
            var13 = undefined;
            var11.splice(arg0, 1);
            var12.splice(arg0, 1);
            var14.splice(arg0, 1);
            var15.splice(arg0, 1);
            var16.splice(arg0, 1);
            method_7675();
        };
        this.method_3620 = (arg0?: string) => {
            if (arg0 === undefined || arg0 === '') {
                throw new Error();
            }
            var20[var19] = arg0;
            var19++;
        };
        this.method_3621 = (arg0: number) => {
            if (arg0 < 0 || arg0 >= var19) {
                throw new Error();
            }
            var19--;
            var20.splice(arg0, 1);
        };
        this.method_3622 = (arg0: number, arg1: number) => {
            if (arg0 < 0 || arg0 >= var10) {
                throw new Error();
            }
            var12[arg0] = arg1;
            method_7675();
        };
        this.method_3623 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
            if (arg0 < 0 || arg0 >= var10) {
                throw new Error();
            }
            const var1 = (1 << arg2) - 1;
            const var2 = arg3 === 31 ? 0xffffffff : (1 << (arg3 + 1)) - 1;
            const var3 = var2 ^ var1;
            arg1 <<= arg2;
            arg1 &= var3;
            let var4 = var14[arg0];
            if ((var4 & var3) === arg1) {
                return;
            }
            var4 &= ~var3;
            var14[arg0] = var4 | arg1;
        };
        this.method_3624 = (arg0: number, arg1: boolean) => {
            if (arg0 < 0 || arg0 >= var10) {
                throw new Error();
            }
            var16[arg0] = arg1;
        };
        this.method_3625 = (arg0: unknown, arg1: number) => {
            var2 = arg0;
            var4 = arg1;
        };
        this.method_2820 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => {
            var5 = arg0;
            var6 = arg1;
            var7 = arg2;
            var8 = arg3;
            var9 = arg4;
        };
        this.method_3626 = (arg0: number, arg1: number) => {
            var21[arg0] = arg1;
        };
        this.method_3627 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
            const var1 = (1 << arg2) - 1;
            const var2 = arg3 === 31 ? 0xffffffff : (1 << (arg3 + 1)) - 1;
            const var3 = var2 ^ var1;
            arg1 <<= arg2;
            arg1 &= var3;
            let var4 = var21[arg0];
            if (var4 === undefined) {
                var4 = 0;
            }
            (var4 as number) &= ~var3;
            var21[arg0] = (var4 as number) | arg1;
        };
        this.method_1976 = method_7677;
        this.method_1974 = (arg0: {
            method_2225: (arg0: number | Int64Parts) => number;
            method_2224: () => { getID: () => number; method_1873: () => number };
        }) => {
            return arg0.method_2225(method_7677(arg0.method_2224()));
        };
    }
}
