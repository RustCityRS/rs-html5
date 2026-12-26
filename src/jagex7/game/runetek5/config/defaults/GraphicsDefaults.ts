import type { Packet } from '../../../../bytepacking/Packet';

// 858 obf: bootstrap.lk
export class GraphicsDefaults {
    // 858 obf: bootstrap.lk._prc
    readonly method_1827: () => number;

    // 858 obf: bootstrap.lk._pre
    readonly method_2179: (arg0?: number) => number;

    // 858 obf: bootstrap.lk._prg
    readonly method_2180: (arg0?: number) => number;

    // 858 obf: bootstrap.lk._prk
    readonly method_1834: () => number;

    // 858 obf: bootstrap.lk._prl
    readonly method_1828: () => number;

    // 858 obf: bootstrap.lk._prm
    readonly method_2181: () => number;

    // 858 obf: bootstrap.lk._pro
    readonly getLoginInterface: () => number;

    // 858 obf: bootstrap.lk._prq
    readonly getLobbyInterface: () => number;

    // 858 obf: bootstrap.lk._prr
    readonly method_2182: () => boolean;

    // 858 obf: bootstrap.lk._prs
    readonly getSpotShadowTexture: () => number;

    // 858 obf: bootstrap.lk._pru
    readonly getSpotShadowTextureAlpha: () => number;

    // 858 obf: bootstrap.lk._prv
    readonly method_1939: () => number[][];

    // 858 obf: bootstrap.lk._prx
    readonly method_1940: () => number[][][];

    // 858 obf: bootstrap.lk._prz
    readonly method_1941: () => number[][];

    // 858 obf: bootstrap.lk._psb
    readonly method_1942: () => number[][][];

    // 858 obf: bootstrap.lk._psc
    readonly method_2183: () => number;

    // 858 obf: bootstrap.lk._psd
    readonly method_1969: () => number;

    // 858 obf: bootstrap.lk._pse
    readonly method_1935: () => boolean;

    // 858 obf: bootstrap.lk._psg
    readonly method_2184: (arg0: boolean) => void;

    // 858 obf: bootstrap.lk._psi
    readonly method_1926: () => boolean;

    // 858 obf: bootstrap.lk._psk
    readonly method_1601: () => number;

    // 858 obf: bootstrap.lk._psm
    readonly method_1602: () => number;

    // 858 obf: bootstrap.lk._pso
    readonly method_1603: () => number;

    // 858 obf: bootstrap.lk._psp
    readonly method_2185: () => number;

    // 858 obf: bootstrap.lk._psr
    readonly getP11FullGroup: () => number;

    // 858 obf: bootstrap.lk._psu
    readonly getP12FullGroup: () => number;

    // 858 obf: bootstrap.lk._psv
    readonly getB12FullGroup: () => number;

    // 858 obf: bootstrap.lk._psw
    readonly getHintHeadIconsGroup: () => number;

    // 858 obf: bootstrap.lk._psy
    readonly getHintMapMarkersGroup: () => number;

    // 858 obf: bootstrap.lk._psz
    readonly getMapFlagGroup: () => number;

    // 858 obf: bootstrap.lk._ptb
    readonly getCrossGroup: () => number;

    // 858 obf: bootstrap.lk._ptd
    readonly getMapDotsGroup: () => number;

    // 858 obf: bootstrap.lk._ptf
    readonly getModIconsGroup: () => number;

    // 858 obf: bootstrap.lk._ptg
    readonly getFloorShadowsGroup: () => number;

    // 858 obf: bootstrap.lk._pth
    readonly getCompassGroup: () => number;

    // 858 obf: bootstrap.lk._ptj
    readonly getOtherLevelGroup: () => number;

    // 858 obf: bootstrap.lk._ptk
    readonly getHintMapEdgeGroup: () => number;

    // 858 obf: bootstrap.lk._ptm
    readonly getMapFlagOffsetX: () => number;

    // 858 obf: bootstrap.lk._ptn
    readonly getMapFlagOffsetY: () => number;

    // 858 obf: bootstrap.lk.<init>
    constructor(arg0: {
        // 858 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1555 ');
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
        this.method_1827 = () => {
            return var2;
        };
        this.method_2179 = (arg0?: number) => {
            if (arg0 === undefined || arg0 < 0 || arg0 >= var2) {
                return 0;
            }
            return var3![arg0];
        };
        this.method_2180 = (arg0?: number) => {
            if (arg0 === undefined || arg0 < 0 || arg0 >= var2) {
                return 0;
            }
            return var4![arg0];
        };
        this.method_1834 = () => {
            return var6;
        };
        this.method_1828 = () => {
            return var8;
        };
        this.method_2181 = () => {
            return var10;
        };
        this.getLoginInterface = () => {
            return var12;
        };
        this.getLobbyInterface = () => {
            return var13;
        };
        this.method_2182 = () => {
            return var14;
        };
        this.getSpotShadowTexture = () => {
            return var15;
        };
        this.getSpotShadowTextureAlpha = () => {
            return var16;
        };
        this.method_1939 = () => {
            return var17;
        };
        this.method_1940 = () => {
            return var18;
        };
        this.method_1941 = () => {
            return var19;
        };
        this.method_1942 = () => {
            return var20;
        };
        this.method_2183 = () => {
            return var22;
        };
        this.method_1969 = () => {
            return var24;
        };
        this.method_1935 = () => {
            return var25;
        };
        this.method_2184 = (arg0: boolean) => {
            var25 = arg0;
        };
        this.method_1926 = () => {
            return var26;
        };
        this.method_1601 = () => {
            return var27;
        };
        this.method_1602 = () => {
            return var28;
        };
        this.method_1603 = () => {
            return var29;
        };
        this.method_2185 = () => {
            return var30;
        };
        this.getP11FullGroup = () => {
            return var33;
        };
        this.getP12FullGroup = () => {
            return var34;
        };
        this.getB12FullGroup = () => {
            return var35;
        };
        this.getHintHeadIconsGroup = () => {
            return var36;
        };
        this.getHintMapMarkersGroup = () => {
            return var37;
        };
        this.getMapFlagGroup = () => {
            return var38;
        };
        this.getCrossGroup = () => {
            return var39;
        };
        this.getMapDotsGroup = () => {
            return var40;
        };
        this.getModIconsGroup = () => {
            return var41;
        };
        this.getFloorShadowsGroup = () => {
            return var42;
        };
        this.getCompassGroup = () => {
            return var43;
        };
        this.getOtherLevelGroup = () => {
            return var44;
        };
        this.getHintMapEdgeGroup = () => {
            return var45;
        };
        this.getMapFlagOffsetX = () => {
            return var46;
        };
        this.getMapFlagOffsetY = () => {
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
                    var3[var52] = var49.g2s();
                    var4![var52] = var49.g2s();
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
                        let var55 = var49.g2();
                        if (var55 === 65535) {
                            var55 = -1;
                        }
                        var17[var53][var54] = var55;
                        const var56 = var49.g2();
                        var18[var53][var54] = new Array<number>(var56);
                        for (let var57 = 0; var57 < var56; var57++) {
                            let var58 = var49.g2();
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
                var31 = var49.g2();
                var32 = var49.g2();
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
                var15 = var49.g2();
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
                var46 = var49.g1s();
                var47 = var49.g1s();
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
                        let var61 = var49.g2();
                        if (var61 === 65535) {
                            var61 = -1;
                        }
                        var19[var59][var60] = var61;
                        const var62 = var49.g2();
                        var20[var59][var60] = new Array<number>(var62);
                        for (let var63 = 0; var63 < var62; var63++) {
                            let var64 = var49.g2();
                            if (var64 === 65535) {
                                var64 = -1;
                            }
                            var20[var59][var60][var63] = var64;
                        }
                    }
                }
            } else {
                throw new Error('1554 ' + var51);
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
