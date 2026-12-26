import type { Packet } from '../bytepacking/Packet';

// 789 obf: bootstrap.bra
export class class_80 {
    // 789 obf: bootstrap.bra._pcm
    readonly method_1491: () => number;

    // 789 obf: bootstrap.bra._pcn
    readonly method_2780: (arg0?: number) => number;

    // 789 obf: bootstrap.bra._pco
    readonly method_2781: (arg0?: number) => number;

    // 789 obf: bootstrap.bra._pcp
    readonly method_1502: () => number;

    // 789 obf: bootstrap.bra._pcr
    readonly method_1495: () => number;

    // 789 obf: bootstrap.bra._pcs
    readonly method_2782: () => number;

    // 789 obf: bootstrap.bra._pcu
    readonly getLoginInterface: () => number;

    // 789 obf: bootstrap.bra._pcv
    readonly method_2783: () => number;

    // 789 obf: bootstrap.bra._pcx
    readonly method_2784: () => boolean;

    // 789 obf: bootstrap.bra._pcy
    readonly method_2785: () => number;

    // 789 obf: bootstrap.bra._pcz
    readonly method_2786: () => number;

    // 789 obf: bootstrap.bra._pdb
    readonly method_1548: () => number[][];

    // 789 obf: bootstrap.bra._pdd
    readonly method_1549: () => number[][][];

    // 789 obf: bootstrap.bra._pde
    readonly method_2787: () => number;

    // 789 obf: bootstrap.bra._pdg
    readonly method_1822: () => number;

    // 789 obf: bootstrap.bra._pdh
    readonly method_1443: () => boolean;

    // 789 obf: bootstrap.bra._pdi
    readonly method_2788: (arg0: boolean) => void;

    // 789 obf: bootstrap.bra._pdk
    readonly method_1783: () => boolean;

    // 789 obf: bootstrap.bra._pdl
    readonly method_2789: () => number;

    // 789 obf: bootstrap.bra._pdm
    readonly method_2790: () => number;

    // 789 obf: bootstrap.bra._pdo
    readonly method_2791: () => number;

    // 789 obf: bootstrap.bra.<init>
    constructor(arg0: {
        // 789 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1113 ');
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
        this.method_1491 = () => {
            return var2;
        };
        this.method_2780 = (arg0?: number) => {
            if (arg0 === undefined || arg0 < 0 || arg0 >= var2) {
                return 0;
            }
            return var3![arg0];
        };
        this.method_2781 = (arg0?: number) => {
            if (arg0 === undefined || arg0 < 0 || arg0 >= var2) {
                return 0;
            }
            return var4![arg0];
        };
        this.method_1502 = () => {
            return var6;
        };
        this.method_1495 = () => {
            return var8;
        };
        this.method_2782 = () => {
            return var10;
        };
        this.getLoginInterface = () => {
            return var12;
        };
        this.method_2783 = () => {
            return var13;
        };
        this.method_2784 = () => {
            return var14;
        };
        this.method_2785 = () => {
            return var15;
        };
        this.method_2786 = () => {
            return var16;
        };
        this.method_1548 = () => {
            return var17;
        };
        this.method_1549 = () => {
            return var18;
        };
        this.method_2787 = () => {
            return var20;
        };
        this.method_1822 = () => {
            return var22;
        };
        this.method_1443 = () => {
            return var23;
        };
        this.method_2788 = (arg0: boolean) => {
            var23 = arg0;
        };
        this.method_1783 = () => {
            return var24;
        };
        this.method_2789 = () => {
            return var25;
        };
        this.method_2790 = () => {
            return var26;
        };
        this.method_2791 = () => {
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
                    var3[var34] = var31.method_292();
                    var4![var34] = var31.method_292();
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
                        let var37 = var31.method_46();
                        if (var37 === 65535) {
                            var37 = -1;
                        }
                        var17[var35][var36] = var37;
                        const var38 = var31.method_46();
                        var18[var35][var36] = new Array<number>(var38);
                        for (let var39 = 0; var39 < var38; var39++) {
                            let var40 = var31.method_46();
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
                var29 = var31.method_46();
                var30 = var31.method_46();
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
                var15 = var31.method_46();
                var16 = var31.g1();
            } else {
                throw new Error('1112 ' + var33);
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
