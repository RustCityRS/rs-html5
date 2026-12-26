import type { Packet } from '../bytepacking/Packet';

// 783 obf: bootstrap.byh
export class class_87 {
    // 783 obf: bootstrap.byh._ovc
    readonly method_2316: () => number;

    // 783 obf: bootstrap.byh._ovd
    readonly method_2278: (arg0?: number) => number;

    // 783 obf: bootstrap.byh._ove
    readonly method_2279: (arg0?: number) => number;

    // 783 obf: bootstrap.byh._ovf
    readonly method_2321: () => number;

    // 783 obf: bootstrap.byh._ovh
    readonly method_2317: () => number;

    // 783 obf: bootstrap.byh._ovi
    readonly method_2641: () => number;

    // 783 obf: bootstrap.byh._ovj
    readonly getLoginInterface: () => number;

    // 783 obf: bootstrap.byh._ovl
    readonly method_2642: () => number;

    // 783 obf: bootstrap.byh._ovn
    readonly method_2643: () => boolean;

    // 783 obf: bootstrap.byh._ovo
    readonly method_1852: () => number;

    // 783 obf: bootstrap.byh._ovp
    readonly method_1853: () => number;

    // 783 obf: bootstrap.byh._ovq
    readonly method_2458: () => number[][];

    // 783 obf: bootstrap.byh._ovs
    readonly method_2459: () => number[][][];

    // 783 obf: bootstrap.byh._ovu
    readonly method_2644: () => number;

    // 783 obf: bootstrap.byh._ovw
    readonly method_2492: () => number;

    // 783 obf: bootstrap.byh._ovx
    readonly method_2308: () => boolean;

    // 783 obf: bootstrap.byh._ovy
    readonly method_2645: (arg0: boolean) => void;

    // 783 obf: bootstrap.byh._ovz
    readonly method_1678: () => boolean;

    // 783 obf: bootstrap.byh._owa
    readonly method_2646: () => number;

    // 783 obf: bootstrap.byh._owb
    readonly method_2647: () => number;

    // 783 obf: bootstrap.byh._owc
    readonly method_2648: () => number;

    // 783 obf: bootstrap.byh.<init>
    constructor(arg0: {
        // 783 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1573 ');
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

        let var20 = 2;

        let var22 = 3;
        let var23 = false;
        let var24 = false;
        let var25 = 0xffff00;
        let var26 = 0xffffff;
        let var27 = 65408;
        this.method_2316 = () => {
            return var2;
        };
        this.method_2278 = (arg0?: number) => {
            if (arg0 === undefined || arg0 < 0 || arg0 >= var2) {
                return 0;
            }
            return var3![arg0];
        };
        this.method_2279 = (arg0?: number) => {
            if (arg0 === undefined || arg0 < 0 || arg0 >= var2) {
                return 0;
            }
            return var4![arg0];
        };
        this.method_2321 = () => {
            return var6;
        };
        this.method_2317 = () => {
            return var8;
        };
        this.method_2641 = () => {
            return var10;
        };
        this.getLoginInterface = () => {
            return var12;
        };
        this.method_2642 = () => {
            return var13;
        };
        this.method_2643 = () => {
            return var14;
        };
        this.method_1852 = () => {
            return var15;
        };
        this.method_1853 = () => {
            return var16;
        };
        this.method_2458 = () => {
            return var17;
        };
        this.method_2459 = () => {
            return var18;
        };
        this.method_2644 = () => {
            return var20;
        };
        this.method_2492 = () => {
            return var22;
        };
        this.method_2308 = () => {
            return var23;
        };
        this.method_2645 = (arg0: boolean) => {
            var23 = arg0;
        };
        this.method_1678 = () => {
            return var24;
        };
        this.method_2646 = () => {
            return var25;
        };
        this.method_2647 = () => {
            return var26;
        };
        this.method_2648 = () => {
            return var27;
        };
        let var29 = -1;
        let var30 = -1;

        const var31 = arg0.data;
        let var32 = false;
        while (true) {
            const var33 = var31.g1();
            if (var33 === 0) {
                break;
            } else if (var33 === 1) {
                if (var3 === null) {
                    var2 = var1;
                    var3 = new Array<number>(var1);
                    var4 = new Array<number>(var1);
                }
                for (let var34 = 0; var34 < var3.length; var34++) {
                    var3[var34] = var31.method_188();
                    var4![var34] = var31.method_188();
                }
                var32 = true;
            } else if (var33 === 2) {
                var11 = var31.gSmart2or4null();
            } else if (var33 === 3) {
                var2 = var31.g1();
                var3 = new Array<number>(var2);
                var4 = new Array<number>(var2);
            } else if (var33 === 4) {
                var14 = false;
            } else if (var33 === 5) {
                var12 = var31.g3();
            } else if (var33 === 6) {
                var13 = var31.g3();
            } else if (var33 === 7) {
                var17 = new Array<number[]>(10);
                var18 = new Array<number[][]>(10);
                for (let var35 = 0; var35 < 10; var35++) {
                    var17[var35] = new Array<number>(4);
                    var18[var35] = new Array<number[]>(4);
                    for (let var36 = 0; var36 < 4; var36++) {
                        let var37 = var31.method_171();
                        if (var37 === 65535) {
                            var37 = -1;
                        }
                        var17[var35][var36] = var37;
                        const var38 = var31.method_171();
                        var18[var35][var36] = new Array<number>(var38);
                        for (let var39 = 0; var39 < var38; var39++) {
                            let var40 = var31.method_171();
                            if (var40 === 65535) {
                                var40 = -1;
                            }
                            var18[var35][var36][var39] = var40;
                        }
                    }
                }
            } else if (var33 === 8) {
            } else if (var33 === 9) {
                var20 = var31.g1();
            } else if (var33 === 10) {
            } else if (var33 === 11) {
                var22 = var31.g1();
            } else if (var33 === 12) {
                var29 = var31.method_171();
                var30 = var31.method_171();
            } else if (var33 === 13) {
                var8 = var31.g1();
            } else if (var33 === 14) {
                var6 = var31.g1();
            } else if (var33 === 15) {
                var10 = var31.g1();
            } else if (var33 === 16) {
                var24 = true;
            } else if (var33 === 17) {
                var25 = var31.g4();
            } else if (var33 === 18) {
                var26 = var31.g4();
            } else if (var33 === 19) {
                var27 = var31.g4();
            } else if (var33 === 20) {
                var15 = var31.method_171();
                var16 = var31.g1();
            } else {
                throw new Error('1572 ' + var33);
            }
        }
        if (!var32) {
            if (var3 == null) {
                var2 = var1;
                var3 = new Array<number>(var1);
                var4 = new Array<number>(var1);
            }
            for (let var41 = 0; var41 < var3.length; var41++) {
                var3[var41] = 0;
                var4![var41] = var41 * 20;
            }
        }
    }
}
