import type { Packet } from '../bytepacking/Packet';

// 854 obf: bootstrap.bhe
export class class_22 {
    // 854 obf: bootstrap.bhe._prv
    readonly method_2933: () => number;

    // 854 obf: bootstrap.bhe._prw
    readonly method_2108: (arg0?: number) => number;

    // 854 obf: bootstrap.bhe._prx
    readonly method_2109: (arg0?: number) => number;

    // 854 obf: bootstrap.bhe._prz
    readonly method_2934: () => number;

    // 854 obf: bootstrap.bhe._psa
    readonly method_2935: () => number;

    // 854 obf: bootstrap.bhe._psc
    readonly method_2936: () => number;

    // 854 obf: bootstrap.bhe._pse
    readonly getLoginInterface: () => number;

    // 854 obf: bootstrap.bhe._psf
    readonly method_2937: () => number;

    // 854 obf: bootstrap.bhe._psh
    readonly method_2938: () => boolean;

    // 854 obf: bootstrap.bhe._psj
    readonly method_2033: () => number;

    // 854 obf: bootstrap.bhe._psk
    readonly method_2034: () => number;

    // 854 obf: bootstrap.bhe._psl
    readonly method_2939: () => number[][];

    // 854 obf: bootstrap.bhe._psm
    readonly method_2940: () => number[][][];

    // 854 obf: bootstrap.bhe._pso
    readonly method_2941: () => number[][];

    // 854 obf: bootstrap.bhe._psp
    readonly method_2942: () => number[][][];

    // 854 obf: bootstrap.bhe._psr
    readonly method_2943: () => number;

    // 854 obf: bootstrap.bhe._pst
    readonly method_2944: () => number;

    // 854 obf: bootstrap.bhe._psv
    readonly method_2945: () => boolean;

    // 854 obf: bootstrap.bhe._psw
    readonly method_2946: (arg0: boolean) => void;

    // 854 obf: bootstrap.bhe._psy
    readonly method_2356: () => boolean;

    // 854 obf: bootstrap.bhe._psz
    readonly method_2947: () => number;

    // 854 obf: bootstrap.bhe._ptb
    readonly method_2948: () => number;

    // 854 obf: bootstrap.bhe._ptd
    readonly method_2949: () => number;

    // 854 obf: bootstrap.bhe._ptf
    readonly method_2950: () => number;

    // 854 obf: bootstrap.bhe._pth
    readonly method_2093: () => number;

    // 854 obf: bootstrap.bhe._pti
    readonly method_2094: () => number;

    // 854 obf: bootstrap.bhe._ptk
    readonly method_2095: () => number;

    // 854 obf: bootstrap.bhe._ptm
    readonly method_2102: () => number;

    // 854 obf: bootstrap.bhe._pto
    readonly method_2103: () => number;

    // 854 obf: bootstrap.bhe._ptp
    readonly method_2097: () => number;

    // 854 obf: bootstrap.bhe._ptr
    readonly method_2100: () => number;

    // 854 obf: bootstrap.bhe._ptt
    readonly method_2098: () => number;

    // 854 obf: bootstrap.bhe._ptv
    readonly method_2101: () => number;

    // 854 obf: bootstrap.bhe._ptw
    readonly method_2951: () => number;

    // 854 obf: bootstrap.bhe._pty
    readonly method_2096: () => number;

    // 854 obf: bootstrap.bhe._pua
    readonly method_2099: () => number;

    // 854 obf: bootstrap.bhe._puc
    readonly method_2104: () => number;

    // 854 obf: bootstrap.bhe._pue
    readonly method_2549: () => unknown;

    // 854 obf: bootstrap.bhe._pug
    readonly method_2550: () => unknown;

    // 854 obf: bootstrap.bhe.<init>
    constructor(arg0: {
        // 854 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1691 ');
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
        this.method_2933 = () => {
            return var2;
        };
        this.method_2108 = (arg0?: number) => {
            if (arg0 === undefined || arg0 < 0 || arg0 >= var2) {
                return 0;
            }
            return var3![arg0];
        };
        this.method_2109 = (arg0?: number) => {
            if (arg0 === undefined || arg0 < 0 || arg0 >= var2) {
                return 0;
            }
            return var4![arg0];
        };
        this.method_2934 = () => {
            return var6;
        };
        this.method_2935 = () => {
            return var8;
        };
        this.method_2936 = () => {
            return var10;
        };
        this.getLoginInterface = () => {
            return var12;
        };
        this.method_2937 = () => {
            return var13;
        };
        this.method_2938 = () => {
            return var14;
        };
        this.method_2033 = () => {
            return var15;
        };
        this.method_2034 = () => {
            return var16;
        };
        this.method_2939 = () => {
            return var17;
        };
        this.method_2940 = () => {
            return var18;
        };
        this.method_2941 = () => {
            return var19;
        };
        this.method_2942 = () => {
            return var20;
        };
        this.method_2943 = () => {
            return var22;
        };
        this.method_2944 = () => {
            return var24;
        };
        this.method_2945 = () => {
            return var25;
        };
        this.method_2946 = (arg0: boolean) => {
            var25 = arg0;
        };
        this.method_2356 = () => {
            return var26;
        };
        this.method_2947 = () => {
            return var27;
        };
        this.method_2948 = () => {
            return var28;
        };
        this.method_2949 = () => {
            return var29;
        };
        this.method_2950 = () => {
            return var30;
        };
        this.method_2093 = () => {
            return var33;
        };
        this.method_2094 = () => {
            return var34;
        };
        this.method_2095 = () => {
            return var35;
        };
        this.method_2102 = () => {
            return var36;
        };
        this.method_2103 = () => {
            return var37;
        };
        this.method_2097 = () => {
            return var38;
        };
        this.method_2100 = () => {
            return var39;
        };
        this.method_2098 = () => {
            return var40;
        };
        this.method_2101 = () => {
            return var41;
        };
        this.method_2951 = () => {
            return var42;
        };
        this.method_2096 = () => {
            return var43;
        };
        this.method_2099 = () => {
            return var44;
        };
        this.method_2104 = () => {
            return var45;
        };
        this.method_2549 = () => {
            return var46;
        };
        this.method_2550 = () => {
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
                    var3[var52] = var49.method_163();
                    var4![var52] = var49.method_163();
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
                        let var55 = var49.method_112();
                        if (var55 === 65535) {
                            var55 = -1;
                        }
                        var17[var53][var54] = var55;
                        const var56 = var49.method_112();
                        var18[var53][var54] = new Array<number>(var56);
                        for (let var57 = 0; var57 < var56; var57++) {
                            let var58 = var49.method_112();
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
                var31 = var49.method_112();
                var32 = var49.method_112();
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
                var15 = var49.method_112();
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
                var46 = var49.method_113();
                var47 = var49.method_113();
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
                        let var61 = var49.method_112();
                        if (var61 === 65535) {
                            var61 = -1;
                        }
                        var19[var59][var60] = var61;
                        const var62 = var49.method_112();
                        var20[var59][var60] = new Array<number>(var62);
                        for (let var63 = 0; var63 < var62; var63++) {
                            let var64 = var49.method_112();
                            if (var64 === 65535) {
                                var64 = -1;
                            }
                            var20[var59][var60][var63] = var64;
                        }
                    }
                }
            } else {
                throw new Error('1690 ' + var51);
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
