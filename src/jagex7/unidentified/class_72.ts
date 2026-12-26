import type { Packet } from '../bytepacking/Packet';

// 780 obf: bootstrap.brq
export class class_72 {
    // 780 obf: bootstrap.brq._ovt
    readonly method_2973: () => number;

    // 780 obf: bootstrap.brq._ovu
    readonly method_3801: (arg0?: number) => number;

    // 780 obf: bootstrap.brq._ovv
    readonly method_3802: (arg0?: number) => number;

    // 780 obf: bootstrap.brq._ovx
    readonly method_2981: () => number;

    // 780 obf: bootstrap.brq._ovy
    readonly method_2974: () => number;

    // 780 obf: bootstrap.brq._owa
    readonly method_3814: () => number;

    // 780 obf: bootstrap.brq._owb
    readonly getLoginInterface: () => number;

    // 780 obf: bootstrap.brq._owc
    readonly method_2698: () => number;

    // 780 obf: bootstrap.brq._owd
    readonly method_3815: () => boolean;

    // 780 obf: bootstrap.brq._owe
    readonly method_2054: () => number[][];

    // 780 obf: bootstrap.brq._owf
    readonly method_2055: () => number[][][];

    // 780 obf: bootstrap.brq._owh
    readonly method_3081: () => number;

    // 780 obf: bootstrap.brq._owj
    readonly method_3223: () => number;

    // 780 obf: bootstrap.brq._owl
    readonly method_2969: () => boolean;

    // 780 obf: bootstrap.brq._own
    readonly method_3816: (arg0: boolean) => void;

    // 780 obf: bootstrap.brq._owp
    readonly method_3046: () => boolean;

    // 780 obf: bootstrap.brq._owr
    readonly method_2567: () => number;

    // 780 obf: bootstrap.brq._ows
    readonly method_2568: () => number;

    // 780 obf: bootstrap.brq._owt
    readonly method_2569: () => number;

    // 780 obf: bootstrap.brq.<init>
    constructor(arg0: {
        // 780 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1289 ');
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
        let var15: number[][];
        let var16: number[][][];

        let var18 = 2;

        let var20 = 3;
        let var21 = false;
        let var22 = false;
        let var23 = 0xffff00;
        let var24 = 0xffffff;
        let var25 = 65408;
        this.method_2973 = () => {
            return var2;
        };
        this.method_3801 = (arg0?: number) => {
            if (arg0 === undefined || arg0 < 0 || arg0 >= var2) {
                return 0;
            }
            return var3![arg0];
        };
        this.method_3802 = (arg0?: number) => {
            if (arg0 === undefined || arg0 < 0 || arg0 >= var2) {
                return 0;
            }
            return var4![arg0];
        };
        this.method_2981 = () => {
            return var6;
        };
        this.method_2974 = () => {
            return var8;
        };
        this.method_3814 = () => {
            return var10;
        };
        this.getLoginInterface = () => {
            return var12;
        };
        this.method_2698 = () => {
            return var13;
        };
        this.method_3815 = () => {
            return var14;
        };
        this.method_2054 = () => {
            return var15;
        };
        this.method_2055 = () => {
            return var16;
        };
        this.method_3081 = () => {
            return var18;
        };
        this.method_3223 = () => {
            return var20;
        };
        this.method_2969 = () => {
            return var21;
        };
        this.method_3816 = (arg0: boolean) => {
            var21 = arg0;
        };
        this.method_3046 = () => {
            return var22;
        };
        this.method_2567 = () => {
            return var23;
        };
        this.method_2568 = () => {
            return var24;
        };
        this.method_2569 = () => {
            return var25;
        };
        let var27 = -1;
        let var28 = -1;

        const var29 = arg0.data;
        let var30 = false;
        while (true) {
            const var31 = var29.g1();
            if (var31 === 0) {
                break;
            } else if (var31 === 1) {
                if (var3 === null) {
                    var2 = var1;
                    var3 = new Array<number>(var1);
                    var4 = new Array<number>(var1);
                }
                for (let var32 = 0; var32 < var3.length; var32++) {
                    var3[var32] = var29.method_302();
                    var4![var32] = var29.method_302();
                }
                var30 = true;
            } else if (var31 === 2) {
                var11 = var29.gSmart2or4null();
            } else if (var31 === 3) {
                var2 = var29.g1();
                var3 = new Array<number>(var2);
                var4 = new Array<number>(var2);
            } else if (var31 === 4) {
                var14 = false;
            } else if (var31 === 5) {
                var12 = var29.g3();
            } else if (var31 === 6) {
                var13 = var29.g3();
            } else if (var31 === 7) {
                var15 = new Array<number[]>(10);
                var16 = new Array<number[][]>(10);
                for (let var33 = 0; var33 < 10; var33++) {
                    var15[var33] = new Array<number>(4);
                    var16[var33] = new Array<number[]>(4);
                    for (let var34 = 0; var34 < 4; var34++) {
                        let var35 = var29.method_69();
                        if (var35 === 65535) {
                            var35 = -1;
                        }
                        var15[var33][var34] = var35;
                        const var36 = var29.method_69();
                        var16[var33][var34] = new Array<number>(var36);
                        for (let var37 = 0; var37 < var36; var37++) {
                            let var38 = var29.method_69();
                            if (var38 === 65535) {
                                var38 = -1;
                            }
                            var16[var33][var34][var37] = var38;
                        }
                    }
                }
            } else if (var31 === 8) {
            } else if (var31 === 9) {
                var18 = var29.g1();
            } else if (var31 === 10) {
            } else if (var31 === 11) {
                var20 = var29.g1();
            } else if (var31 === 12) {
                var27 = var29.method_69();
                var28 = var29.method_69();
            } else if (var31 === 13) {
                var8 = var29.g1();
            } else if (var31 === 14) {
                var6 = var29.g1();
            } else if (var31 === 15) {
                var10 = var29.g1();
            } else if (var31 === 16) {
                var22 = true;
            } else if (var31 === 17) {
                var23 = var29.g4();
            } else if (var31 === 18) {
                var24 = var29.g4();
            } else if (var31 === 19) {
                var25 = var29.g4();
            } else {
                throw new Error('1288 ' + var31);
            }
        }
        if (!var30) {
            if (var3 == null) {
                var2 = var1;
                var3 = new Array<number>(var1);
                var4 = new Array<number>(var1);
            }
            for (let var39 = 0; var39 < var3.length; var39++) {
                var3[var39] = 0;
                var4![var39] = var39 * 20;
            }
        }
    }
}
