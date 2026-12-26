import type { Packet } from '../../../bytepacking/Packet';
import type { Int64Parts } from '../../../bytepacking/Packet';
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';

// 783 obf: bootstrap.bxk.c
const field_5833 = 500;
// 783 obf: bootstrap.bxk.a
const field_5834 = 100;
// 783 obf: bootstrap.bxk.b
const field_5835 = 6;

// 783 obf: bootstrap.bxk
export class ClanSettings {
    // 783 obf: bootstrap.bxk._tjn
    readonly method_2906: () => number;

    // 783 obf: bootstrap.bxk._tjp
    readonly method_2907: () => void;

    // 783 obf: bootstrap.bxk._crl
    readonly method_2916: () => unknown;

    // 783 obf: bootstrap.bxk._ucp
    readonly method_2917: () => number;

    // 783 obf: bootstrap.bxk._ucq
    readonly method_2918: () => number;

    // 783 obf: bootstrap.bxk._tjr
    readonly method_2919: () => boolean;

    // 783 obf: bootstrap.bxk._tjs
    readonly method_2920: () => unknown;

    // 783 obf: bootstrap.bxk._tjt
    readonly method_2921: () => unknown;

    // 783 obf: bootstrap.bxk._ucs
    readonly method_2922: () => unknown;

    // 783 obf: bootstrap.bxk._uct
    readonly method_2923: () => unknown;

    // 783 obf: bootstrap.bxk._ucv
    readonly method_2924: () => number;

    // 783 obf: bootstrap.bxk._ucw
    readonly method_2925: (arg0: number) => string | undefined;

    // 783 obf: bootstrap.bxk._ucx
    readonly method_2926: (arg0: number) => number;

    // 783 obf: bootstrap.bxk._ucz
    readonly method_2927: (arg0: number) => number;

    // 783 obf: bootstrap.bxk._uda
    readonly method_2928: (arg0: number, arg1: number, arg2: number) => number;

    // 783 obf: bootstrap.bxk._udb
    readonly method_2929: (arg0: number) => number;

    // 783 obf: bootstrap.bxk._udd
    readonly method_2930: (arg0: number) => boolean;

    // 783 obf: bootstrap.bxk._udf
    readonly method_2931: () => number;

    // 783 obf: bootstrap.bxk._udg
    readonly method_2932: () => number;

    // 783 obf: bootstrap.bxk._udi
    readonly method_2933: () => number;

    // 783 obf: bootstrap.bxk._udj
    readonly method_2934: (arg0: number) => string | undefined;

    // 783 obf: bootstrap.bxk._udk
    readonly method_2935: (arg0?: string) => number;

    // 783 obf: bootstrap.bxk._udm
    readonly method_2894: (arg0: string, arg1: number) => void;

    // 783 obf: bootstrap.bxk._udo
    readonly method_2896: (arg0: number) => void;

    // 783 obf: bootstrap.bxk._udp
    readonly method_2902: (arg0?: string) => void;

    // 783 obf: bootstrap.bxk._udq
    readonly method_2895: (arg0: number) => void;

    // 783 obf: bootstrap.bxk._uds
    readonly method_2897: (arg0: number, arg1: number) => void;

    // 783 obf: bootstrap.bxk._udt
    readonly method_2898: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 783 obf: bootstrap.bxk._udu
    readonly method_2899: (arg0: number, arg1: boolean) => void;

    // 783 obf: bootstrap.bxk._udw
    readonly method_2903: (arg0: unknown, arg1: number) => void;

    // 783 obf: bootstrap.bxk._tjy
    readonly method_2904: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 783 obf: bootstrap.bxk._udy
    readonly method_2900: (arg0: number, arg1: number) => void;

    // 783 obf: bootstrap.bxk._udz
    readonly method_2905: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 783 obf: bootstrap.bxk._lao
    readonly method_1885: (arg0: {
        // 783 obf: bootstrap._bev
        getID: () => number;

        // 783 obf: bootstrap._ire
        method_1833: () => number;
    }) => number | Int64Parts;

    // 783 obf: bootstrap.bxk._lav
    readonly method_1883: (arg0: {
        method_2309: (arg0: number | Int64Parts) => number;
        method_2310: () => { getID: () => number; method_1833: () => number };
    }) => unknown;

    // 783 obf: bootstrap.bxk.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('1736 ');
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
        let var13: { field_3279: number; field_2586: string | undefined }[] | undefined = undefined;
        let var14: number[] = [];
        let var15: number[] = [];
        let var16: boolean[] = [];
        let var17 = -1;
        let var18 = -1;
        let var19 = 0;
        let var20: (string | undefined)[] = [];
        let var21: (number | Int64Parts)[] = [];
        const method_7620 = () => {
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
                    if (var2 === ChatRank.field_3269) {
                        var18 = var1;
                    }
                    var1 = var3;
                    var2 = var12[var3];
                } else if (var18 === -1 && var12[var3] === ChatRank.field_3269) {
                    var18 = var3;
                }
            }
            var17 = var1;
            if (var17 !== -1) {
                var12[var17] = ChatRank.field_3223;
            }
        };
        const method_7621 = (arg0: {
            // 783 obf: bootstrap._itb
            g1: () => number;

            // 783 obf: bootstrap._ith
            g4: () => number;

            // 783 obf: bootstrap._itd
            method_171: () => number;

            // 783 obf: bootstrap._iuf
            method_190: () => unknown;

            // 783 obf: bootstrap._itc
            method_189: () => number;

            // 783 obf: bootstrap._itn
            method_472: () => Int64Parts;
        }): void => {
            let var1_2: number | Int64Parts | undefined;

            const var2_2 = arg0.g1();
            if (var2_2 < 1 || var2_2 > field_5835) {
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
            var10 = arg0.method_171();
            var19 = arg0.g1();
            var2 = arg0.method_190();
            if (var2_2 >= 4) {
                var4 = arg0.g4();
            } else {
                var4 = 0;
            }
            var5 = arg0.g1() === 1;
            var6 = arg0.method_189();
            var7 = arg0.method_189();
            var8 = arg0.method_189();
            var9 = arg0.method_189();
            if (var10 > 0) {
                var11 = new Array<string | undefined>(var10);
                var12 = new Array<number>(var10);
                var14 = new Array<number>(var10);
                var15 = new Array<number>(var10);
                var16 = new Array<boolean>(var10);
                for (let var4_2 = 0; var4_2 < var10; var4_2++) {
                    var11[var4_2] = arg0.method_190() as string | undefined;
                    if (var11[var4_2] === '') {
                        var11[var4_2] = undefined;
                    }
                    var12[var4_2] = arg0.method_189();
                    if (var2_2 >= 2) {
                        var14[var4_2] = arg0.g4();
                    } else {
                        var14[var4_2] = 0;
                    }
                    if (var2_2 >= 5) {
                        var15[var4_2] = arg0.method_171();
                    } else {
                        var15[var4_2] = 0;
                    }
                    if (var2_2 >= 6) {
                        var16[var4_2] = arg0.g1() === 1;
                    } else {
                        var16[var4_2] = false;
                    }
                }
                method_7620();
            }
            if (var19 > 0) {
                var20 = new Array<string | undefined>(var19);
                for (let var5_2 = 0; var5_2 < var19; var5_2++) {
                    var20[var5_2] = arg0.method_190() as string | undefined;
                    if (var20[var5_2] === '') {
                        var20[var5_2] = undefined;
                    }
                }
            }
            if (var2_2 >= 3) {
                let var6_2 = arg0.method_171();
                if (var6_2 > 0) {
                    var21 = [];
                    while (var6_2-- > 0) {
                        const var7_2 = arg0.g4();
                        const var8_2 = var7_2 & 0x3fffffff;
                        const var9_2 = var7_2 >>> 30;

                        if (var9_2 === 0) {
                            var1_2 = arg0.g4();
                        } else if (var9_2 === 1) {
                            var1_2 = arg0.method_472();
                        } else if (var9_2 === 2) {
                            var1_2 = arg0.method_190() as number | Int64Parts;
                        }

                        var21[var8_2] = var1_2!;
                    }
                }
            }
        };

        method_7621(arg0);

        const method_7622 = (arg0: {
            // 783 obf: bootstrap._bev
            getID: () => number;

            // 783 obf: bootstrap._ire
            method_1833: () => number;
        }) => {
            if (var21[arg0.getID()] === undefined) {
                return arg0.method_1833();
            }
            return var21[arg0.getID()];
        };
        this.method_2906 = () => {
            return var1;
        };
        this.method_2907 = () => {
            var1++;
        };
        this.method_2916 = () => {
            return var2;
        };
        this.method_2917 = () => {
            return var3;
        };
        this.method_2918 = () => {
            return var4;
        };
        this.method_2919 = () => {
            return var5;
        };
        this.method_2920 = () => {
            return var6;
        };
        this.method_2921 = () => {
            return var7;
        };
        this.method_2922 = () => {
            return var8;
        };
        this.method_2923 = () => {
            return var9;
        };
        this.method_2924 = () => {
            return var10;
        };
        this.method_2925 = (arg0: number) => {
            return var11[arg0];
        };
        this.method_2926 = (arg0: number) => {
            return var12[arg0];
        };
        this.method_2927 = (arg0: number) => {
            if (var13 === undefined) {
                var13 = new Array<{ field_3279: number; field_2586: string | undefined }>(var10);
                for (let var1 = 0; var1 < var10; var1++) {
                    var13[var1] = {
                        field_2586: var11[var1],
                        field_3279: var1
                    };
                }
                (
                    var13.sort as ((
                        arg0: (
                            arg0: {
                                // 783 obf: bootstrap._bdv
                                field_2586: { localeCompare: (arg0: unknown) => unknown };
                            },
                            arg1: {
                                // 783 obf: bootstrap._bdv
                                field_2586: unknown;
                            }
                        ) => unknown
                    ) => { field_3279: number; field_2586: string | undefined }[]) &
                        typeof var13.sort
                )((arg0, arg1) => {
                    return arg0.field_2586.localeCompare(arg1.field_2586);
                });
            }
            return var13[arg0].field_3279;
        };
        this.method_2928 = (arg0: number, arg1: number, arg2: number) => {
            const var1 = arg2 === 31 ? -1 : (1 << (arg2 + 1)) - 1;
            return (var14[arg0] & var1) >>> arg1;
        };
        this.method_2929 = (arg0: number) => {
            return var15[arg0];
        };
        this.method_2930 = (arg0: number) => {
            return var16[arg0];
        };
        this.method_2931 = () => {
            return var17;
        };
        this.method_2932 = () => {
            return var18;
        };
        this.method_2933 = () => {
            return var19;
        };
        this.method_2934 = (arg0: number) => {
            return var20[arg0];
        };
        this.method_2935 = (arg0?: string) => {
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
        this.method_2894 = (arg0: string, arg1: number) => {
            if (arg0 === undefined || arg0 === '') {
                throw new Error();
            }
            var11[var10] = arg0;
            if (var17 === -1) {
                var17 = var10;
                var12[var10] = ChatRank.field_3223;
            } else {
                var12[var10] = ChatRank.field_3277;
            }
            var14[var10] = 0;
            var15[var10] = arg1;
            var16[var10] = false;
            var10++;
            var13 = undefined;
        };
        this.method_2896 = (arg0: number) => {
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
            method_7620();
        };
        this.method_2902 = (arg0?: string) => {
            if (arg0 === undefined || arg0 === '') {
                throw new Error();
            }
            var20[var19] = arg0;
            var19++;
        };
        this.method_2895 = (arg0: number) => {
            if (arg0 < 0 || arg0 >= var19) {
                throw new Error();
            }
            var19--;
            var20.splice(arg0, 1);
        };
        this.method_2897 = (arg0: number, arg1: number) => {
            if (arg0 < 0 || arg0 >= var10) {
                throw new Error();
            }
            var12[arg0] = arg1;
            method_7620();
        };
        this.method_2898 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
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
        this.method_2899 = (arg0: number, arg1: boolean) => {
            if (arg0 < 0 || arg0 >= var10) {
                throw new Error();
            }
            var16[arg0] = arg1;
        };
        this.method_2903 = (arg0: unknown, arg1: number) => {
            var2 = arg0;
            var4 = arg1;
        };
        this.method_2904 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => {
            var5 = arg0;
            var6 = arg1;
            var7 = arg2;
            var8 = arg3;
            var9 = arg4;
        };
        this.method_2900 = (arg0: number, arg1: number) => {
            var21[arg0] = arg1;
        };
        this.method_2905 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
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
        this.method_1885 = method_7622;
        this.method_1883 = (arg0: {
            method_2309: (arg0: number | Int64Parts) => number;
            method_2310: () => { getID: () => number; method_1833: () => number };
        }) => {
            return arg0.method_2309(method_7622(arg0.method_2310()));
        };
    }
}
