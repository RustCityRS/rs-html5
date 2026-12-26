import type { Packet } from '../bytepacking/Packet';

// 855 obf: bootstrap.gh
export class class_79 {
    // 855 obf: bootstrap.gh._psp
    readonly method_2936: () => number;

    // 855 obf: bootstrap.gh._psr
    readonly method_3527: (arg0?: number) => number;

    // 855 obf: bootstrap.gh._pst
    readonly method_3528: (arg0?: number) => number;

    // 855 obf: bootstrap.gh._psu
    readonly method_2945: () => number;

    // 855 obf: bootstrap.gh._psv
    readonly method_2938: () => number;

    // 855 obf: bootstrap.gh._psx
    readonly method_3529: () => number;

    // 855 obf: bootstrap.gh._psy
    readonly getLoginInterface: () => number;

    // 855 obf: bootstrap.gh._psz
    readonly method_3301: () => number;

    // 855 obf: bootstrap.gh._pta
    readonly method_1314: () => boolean;

    // 855 obf: bootstrap.gh._ptb
    readonly method_3375: () => number;

    // 855 obf: bootstrap.gh._ptd
    readonly method_3376: () => number;

    // 855 obf: bootstrap.gh._pte
    readonly method_3057: () => number[][];

    // 855 obf: bootstrap.gh._ptf
    readonly method_3058: () => number[][][];

    // 855 obf: bootstrap.gh._ptg
    readonly method_3059: () => number[][];

    // 855 obf: bootstrap.gh._pth
    readonly method_3060: () => number[][][];

    // 855 obf: bootstrap.gh._pti
    readonly method_3418: () => number;

    // 855 obf: bootstrap.gh._ptj
    readonly method_3083: () => number;

    // 855 obf: bootstrap.gh._ptl
    readonly method_2959: () => boolean;

    // 855 obf: bootstrap.gh._ptm
    readonly method_3530: (arg0: boolean) => void;

    // 855 obf: bootstrap.gh._ptn
    readonly method_3046: () => boolean;

    // 855 obf: bootstrap.gh._pto
    readonly method_2279: () => number;

    // 855 obf: bootstrap.gh._ptp
    readonly method_2280: () => number;

    // 855 obf: bootstrap.gh._ptq
    readonly method_2281: () => number;

    // 855 obf: bootstrap.gh._ptr
    readonly method_3243: () => number;

    // 855 obf: bootstrap.gh._pts
    readonly method_1113: () => number;

    // 855 obf: bootstrap.gh._ptu
    readonly method_1114: () => number;

    // 855 obf: bootstrap.gh._ptv
    readonly method_1115: () => number;

    // 855 obf: bootstrap.gh._ptw
    readonly method_1122: () => number;

    // 855 obf: bootstrap.gh._pty
    readonly method_1123: () => number;

    // 855 obf: bootstrap.gh._pua
    readonly method_1117: () => number;

    // 855 obf: bootstrap.gh._puc
    readonly method_1120: () => number;

    // 855 obf: bootstrap.gh._pue
    readonly method_1118: () => number;

    // 855 obf: bootstrap.gh._puf
    readonly method_1121: () => number;

    // 855 obf: bootstrap.gh._puh
    readonly method_3531: () => number;

    // 855 obf: bootstrap.gh._puj
    readonly method_1116: () => number;

    // 855 obf: bootstrap.gh._puk
    readonly method_1119: () => number;

    // 855 obf: bootstrap.gh._pul
    readonly method_1124: () => number;

    // 855 obf: bootstrap.gh._pun
    readonly method_3532: () => unknown;

    // 855 obf: bootstrap.gh._puo
    readonly method_3533: () => unknown;

    // 855 obf: bootstrap.gh.<init>
    constructor(arg0: {
        // 855 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1482 ');
        }
        const var1 = 4;
        let var2 = var1;
        let var3: number[] | null = null;
        let var4: number[] | null = null;
        const var5 = 4;
        let var6 = var5;
        const var7 = 4;
        let var8 = var7;
        const var9 = 7;
        let var10 = var9;
        let var11 = -1;
        let var12 = -1;
        let var13 = -1;
        let var14 = true;
        let var15 = -1;
        let var16 = 0;
        let var17: number[][];
        let var18: number[][][];
        let var19: number[][];
        let var20: number[][][];

        let var22 = 2;

        let var24 = 3;
        let var25 = false;
        let var26 = false;
        let var27 = 0xffff00;
        let var28 = 0xffffff;
        let var29 = 65408;
        let var30 = 100;
        let var31 = -1;
        let var32 = -1;
        let var33 = -1;
        let var34 = -1;
        let var35 = -1;
        let var36 = -1;
        let var37 = -1;
        let var38 = -1;
        let var39 = -1;
        let var40 = -1;
        let var41 = -1;
        let var42 = -1;
        let var43 = -1;
        let var44 = -1;
        let var45 = -1;
        let var46: number;
        let var47: number;
        this.method_2936 = () => {
            return var2;
        };
        this.method_3527 = (arg0?: number) => {
            if (arg0 === undefined || arg0 < 0 || arg0 >= var2) {
                return 0;
            }
            return var3![arg0];
        };
        this.method_3528 = (arg0?: number) => {
            if (arg0 === undefined || arg0 < 0 || arg0 >= var2) {
                return 0;
            }
            return var4![arg0];
        };
        this.method_2945 = () => {
            return var6;
        };
        this.method_2938 = () => {
            return var8;
        };
        this.method_3529 = () => {
            return var10;
        };
        this.getLoginInterface = () => {
            return var12;
        };
        this.method_3301 = () => {
            return var13;
        };
        this.method_1314 = () => {
            return var14;
        };
        this.method_3375 = () => {
            return var15;
        };
        this.method_3376 = () => {
            return var16;
        };
        this.method_3057 = () => {
            return var17;
        };
        this.method_3058 = () => {
            return var18;
        };
        this.method_3059 = () => {
            return var19;
        };
        this.method_3060 = () => {
            return var20;
        };
        this.method_3418 = () => {
            return var22;
        };
        this.method_3083 = () => {
            return var24;
        };
        this.method_2959 = () => {
            return var25;
        };
        this.method_3530 = (arg0: boolean) => {
            var25 = arg0;
        };
        this.method_3046 = () => {
            return var26;
        };
        this.method_2279 = () => {
            return var27;
        };
        this.method_2280 = () => {
            return var28;
        };
        this.method_2281 = () => {
            return var29;
        };
        this.method_3243 = () => {
            return var30;
        };
        this.method_1113 = () => {
            return var33;
        };
        this.method_1114 = () => {
            return var34;
        };
        this.method_1115 = () => {
            return var35;
        };
        this.method_1122 = () => {
            return var36;
        };
        this.method_1123 = () => {
            return var37;
        };
        this.method_1117 = () => {
            return var38;
        };
        this.method_1120 = () => {
            return var39;
        };
        this.method_1118 = () => {
            return var40;
        };
        this.method_1121 = () => {
            return var41;
        };
        this.method_3531 = () => {
            return var42;
        };
        this.method_1116 = () => {
            return var43;
        };
        this.method_1119 = () => {
            return var44;
        };
        this.method_1124 = () => {
            return var45;
        };
        this.method_3532 = () => {
            return var46;
        };
        this.method_3533 = () => {
            return var47;
        };

        const var49 = arg0.data;
        let var50 = false;
        while (true) {
            const var51 = var49.g1();
            if (var51 === 0) {
                break;
            } else if (var51 === 1) {
                if (var3 === null) {
                    var2 = var1;
                    var3 = new Array<number>(var1);
                    var4 = new Array<number>(var1);
                }
                for (let var52 = 0; var52 < var3.length; var52++) {
                    var3[var52] = var49.method_647();
                    var4![var52] = var49.method_647();
                }
                var50 = true;
            } else if (var51 === 2) {
                var11 = var49.gSmart2or4null();
            } else if (var51 === 3) {
                var2 = var49.g1();
                var3 = new Array<number>(var2);
                var4 = new Array<number>(var2);
            } else if (var51 === 4) {
                var14 = false;
            } else if (var51 === 5) {
                var12 = var49.g3();
            } else if (var51 === 6) {
                var13 = var49.g3();
            } else if (var51 === 7) {
                var17 = new Array<number[]>(10);
                var18 = new Array<number[][]>(10);
                for (let var53 = 0; var53 < 10; var53++) {
                    var17[var53] = new Array<number>(4);
                    var18[var53] = new Array<number[]>(4);
                    for (let var54 = 0; var54 < 4; var54++) {
                        let var55 = var49.method_142();
                        if (var55 === 65535) {
                            var55 = -1;
                        }
                        var17[var53][var54] = var55;
                        const var56 = var49.method_142();
                        var18[var53][var54] = new Array<number>(var56);
                        for (let var57 = 0; var57 < var56; var57++) {
                            let var58 = var49.method_142();
                            if (var58 === 65535) {
                                var58 = -1;
                            }
                            var18[var53][var54][var57] = var58;
                        }
                    }
                }
            } else if (var51 === 8) {
            } else if (var51 === 9) {
                var22 = var49.g1();
            } else if (var51 === 10) {
            } else if (var51 === 11) {
                var24 = var49.g1();
            } else if (var51 === 12) {
                var31 = var49.method_142();
                var32 = var49.method_142();
            } else if (var51 === 13) {
                var8 = var49.g1();
            } else if (var51 === 14) {
                var6 = var49.g1();
            } else if (var51 === 15) {
                var10 = var49.g1();
            } else if (var51 === 16) {
                var26 = true;
            } else if (var51 === 17) {
                var27 = var49.g4();
            } else if (var51 === 18) {
                var28 = var49.g4();
            } else if (var51 === 19) {
                var29 = var49.g4();
            } else if (var51 === 20) {
                var15 = var49.method_142();
                var16 = var49.g1();
            } else if (var51 === 21) {
                var30 = var49.g1();
            } else if (var51 === 22) {
                var33 = var49.gSmart2or4null();
                var34 = var49.gSmart2or4null();
                var35 = var49.gSmart2or4null();
                var36 = var49.gSmart2or4null();
                var37 = var49.gSmart2or4null();
                var38 = var49.gSmart2or4null();
                var46 = var49.method_145();
                var47 = var49.method_145();
                var39 = var49.gSmart2or4null();
                var40 = var49.gSmart2or4null();
                var41 = var49.gSmart2or4null();
                var42 = var49.gSmart2or4null();
                var43 = var49.gSmart2or4null();
                var44 = var49.gSmart2or4null();
                var45 = var49.gSmart2or4null();
            } else if (var51 === 23) {
                var19 = new Array<number[]>(10);
                var20 = new Array<number[][]>(10);
                for (let var59 = 0; var59 < 10; var59++) {
                    var19[var59] = new Array<number>(4);
                    var20[var59] = new Array<number[]>(4);
                    for (let var60 = 0; var60 < 4; var60++) {
                        let var61 = var49.method_142();
                        if (var61 === 65535) {
                            var61 = -1;
                        }
                        var19[var59][var60] = var61;
                        const var62 = var49.method_142();
                        var20[var59][var60] = new Array<number>(var62);
                        for (let var63 = 0; var63 < var62; var63++) {
                            let var64 = var49.method_142();
                            if (var64 === 65535) {
                                var64 = -1;
                            }
                            var20[var59][var60][var63] = var64;
                        }
                    }
                }
            } else {
                throw new Error('1481 ' + var51);
            }
        }
        if (!var50) {
            if (var3 == null) {
                var2 = var1;
                var3 = new Array<number>(var1);
                var4 = new Array<number>(var1);
            }
            for (let var65 = 0; var65 < var3.length; var65++) {
                var3[var65] = 0;
                var4![var65] = var65 * 20;
            }
        }
    }
}
