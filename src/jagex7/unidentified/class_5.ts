import type { Packet } from '../bytepacking/Packet';

// 831 obf: bootstrap.bbb
export class class_5 {
    // 831 obf: bootstrap.bbb._prg
    readonly method_1606: () => number;

    // 831 obf: bootstrap.bbb._prj
    readonly method_3852: (arg0?: number) => number;

    // 831 obf: bootstrap.bbb._prk
    readonly method_3853: (arg0?: number) => number;

    // 831 obf: bootstrap.bbb._prm
    readonly method_1616: () => number;

    // 831 obf: bootstrap.bbb._pro
    readonly method_1609: () => number;

    // 831 obf: bootstrap.bbb._prq
    readonly method_3854: () => number;

    // 831 obf: bootstrap.bbb._prs
    readonly getLoginInterface: () => number;

    // 831 obf: bootstrap.bbb._prt
    readonly method_3855: () => number;

    // 831 obf: bootstrap.bbb._prv
    readonly method_3739: () => boolean;

    // 831 obf: bootstrap.bbb._prx
    readonly method_2631: () => number;

    // 831 obf: bootstrap.bbb._pry
    readonly method_2632: () => number;

    // 831 obf: bootstrap.bbb._psa
    readonly method_1832: () => number[][];

    // 831 obf: bootstrap.bbb._psb
    readonly method_1833: () => number[][][];

    // 831 obf: bootstrap.bbb._psd
    readonly method_3856: () => number;

    // 831 obf: bootstrap.bbb._psf
    readonly method_1867: () => number;

    // 831 obf: bootstrap.bbb._psg
    readonly method_1591: () => boolean;

    // 831 obf: bootstrap.bbb._psh
    readonly method_3857: (arg0: boolean) => void;

    // 831 obf: bootstrap.bbb._psi
    readonly method_1809: () => boolean;

    // 831 obf: bootstrap.bbb._psk
    readonly method_2561: () => number;

    // 831 obf: bootstrap.bbb._psl
    readonly method_2562: () => number;

    // 831 obf: bootstrap.bbb._psn
    readonly method_2563: () => number;

    // 831 obf: bootstrap.bbb._psp
    readonly method_3858: () => number;

    // 831 obf: bootstrap.bbb.<init>
    constructor(arg0: {
        // 831 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('686 ');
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
        let var28 = 100;
        this.method_1606 = () => {
            return var2;
        };
        this.method_3852 = (arg0?: number) => {
            if (arg0 === undefined || arg0 < 0 || arg0 >= var2) {
                return 0;
            }
            return var3![arg0];
        };
        this.method_3853 = (arg0?: number) => {
            if (arg0 === undefined || arg0 < 0 || arg0 >= var2) {
                return 0;
            }
            return var4![arg0];
        };
        this.method_1616 = () => {
            return var6;
        };
        this.method_1609 = () => {
            return var8;
        };
        this.method_3854 = () => {
            return var10;
        };
        this.getLoginInterface = () => {
            return var12;
        };
        this.method_3855 = () => {
            return var13;
        };
        this.method_3739 = () => {
            return var14;
        };
        this.method_2631 = () => {
            return var15;
        };
        this.method_2632 = () => {
            return var16;
        };
        this.method_1832 = () => {
            return var17;
        };
        this.method_1833 = () => {
            return var18;
        };
        this.method_3856 = () => {
            return var20;
        };
        this.method_1867 = () => {
            return var22;
        };
        this.method_1591 = () => {
            return var23;
        };
        this.method_3857 = (arg0: boolean) => {
            var23 = arg0;
        };
        this.method_1809 = () => {
            return var24;
        };
        this.method_2561 = () => {
            return var25;
        };
        this.method_2562 = () => {
            return var26;
        };
        this.method_2563 = () => {
            return var27;
        };
        this.method_3858 = () => {
            return var28;
        };
        let var30 = -1;
        let var31 = -1;

        const var32 = arg0.data;
        let var33 = false;
        while (true) {
            const var34 = var32.g1();
            if (var34 === 0) {
                break;
            } else if (var34 === 1) {
                if (var3 === null) {
                    var2 = var1;
                    var3 = new Array<number>(var1);
                    var4 = new Array<number>(var1);
                }
                for (let var35 = 0; var35 < var3.length; var35++) {
                    var3[var35] = var32.method_227();
                    var4![var35] = var32.method_227();
                }
                var33 = true;
            } else if (var34 === 2) {
                var11 = var32.gSmart2or4null();
            } else if (var34 === 3) {
                var2 = var32.g1();
                var3 = new Array<number>(var2);
                var4 = new Array<number>(var2);
            } else if (var34 === 4) {
                var14 = false;
            } else if (var34 === 5) {
                var12 = var32.g3();
            } else if (var34 === 6) {
                var13 = var32.g3();
            } else if (var34 === 7) {
                var17 = new Array<number[]>(10);
                var18 = new Array<number[][]>(10);
                for (let var36 = 0; var36 < 10; var36++) {
                    var17[var36] = new Array<number>(4);
                    var18[var36] = new Array<number[]>(4);
                    for (let var37 = 0; var37 < 4; var37++) {
                        let var38 = var32.method_226();
                        if (var38 === 65535) {
                            var38 = -1;
                        }
                        var17[var36][var37] = var38;
                        const var39 = var32.method_226();
                        var18[var36][var37] = new Array<number>(var39);
                        for (let var40 = 0; var40 < var39; var40++) {
                            let var41 = var32.method_226();
                            if (var41 === 65535) {
                                var41 = -1;
                            }
                            var18[var36][var37][var40] = var41;
                        }
                    }
                }
            } else if (var34 === 8) {
            } else if (var34 === 9) {
                var20 = var32.g1();
            } else if (var34 === 10) {
            } else if (var34 === 11) {
                var22 = var32.g1();
            } else if (var34 === 12) {
                var30 = var32.method_226();
                var31 = var32.method_226();
            } else if (var34 === 13) {
                var8 = var32.g1();
            } else if (var34 === 14) {
                var6 = var32.g1();
            } else if (var34 === 15) {
                var10 = var32.g1();
            } else if (var34 === 16) {
                var24 = true;
            } else if (var34 === 17) {
                var25 = var32.g4();
            } else if (var34 === 18) {
                var26 = var32.g4();
            } else if (var34 === 19) {
                var27 = var32.g4();
            } else if (var34 === 20) {
                var15 = var32.method_226();
                var16 = var32.g1();
            } else if (var34 === 21) {
                var28 = var32.g1();
            } else {
                throw new Error('685 ' + var34);
            }
        }
        if (!var33) {
            if (var3 == null) {
                var2 = var1;
                var3 = new Array<number>(var1);
                var4 = new Array<number>(var1);
            }
            for (let var42 = 0; var42 < var3.length; var42++) {
                var3[var42] = 0;
                var4![var42] = var42 * 20;
            }
        }
    }
}
