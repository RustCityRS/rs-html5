import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

// 855 obf: bootstrap.xj
export interface SequencePlayback {
    // 855 obf: bootstrap.xj._wjx
    method_1572: () => boolean;

    // 855 obf: bootstrap.xj._ic
    method_1053: () => boolean;

    // 855 obf: bootstrap.xj._bkn
    method_1573: () => number;

    // 855 obf: bootstrap.xj._bkp
    method_1574: (arg0: number) => void;

    // 855 obf: bootstrap.xj._wjy
    method_1054: () => boolean;

    // 855 obf: bootstrap.xj._wka
    method_1055: () => number;

    // 855 obf: bootstrap.xj._wkc
    method_1057: () => number;

    // 855 obf: bootstrap.xj._bel
    method_380: (arg0: number, arg1?: number) => void;

    // 855 obf: bootstrap.xj._bkm
    method_1575: () => void;

    // 855 obf: bootstrap.xj._wke
    method_1576: (arg0: number) => void;

    // 855 obf: bootstrap.xj._jz
    method_356: (arg0: number) => undefined;

    // 855 obf: bootstrap.xj._wki
    method_1056: () => number;
}

// 855 obf: bootstrap.xj.a
// 855 obf: bootstrap.xj
export const SequencePlayback = (arg0: {
    // 855 obf: bootstrap._bke
    field_1809: number[];
    // 855 obf: bootstrap._io
    field_1810: number;
    // 855 obf: bootstrap._hv
    field_1811: number;
    // 855 obf: bootstrap._bkg
    field_1812: number;
    // 855 obf: bootstrap._biy
    field_1813: boolean;
    // 855 obf: bootstrap._bki
    field_1814: number;
    // 855 obf: bootstrap._bkj
    field_1815: number;
    // 855 obf: bootstrap._bja
    field_1816: boolean;
}) => {
    let var1: number[] | null = null;
    let var2 = AnimationConstants.field_676;
    let var3 = 0;
    let var4 = false;

    let var5 = 0;
    let var6 = 0;
    let var7 = false;

    let var8 = 0;

    const var9 = -1;
    let var10 = 0;
    let var11 = 0;
    let var12: number;

    let var13: number;

    if (arg0.field_1809 === undefined || arg0.field_1810 === undefined || arg0.field_1811 === undefined || arg0.field_1812 === undefined || arg0.field_1813 === undefined || arg0.field_1814 === undefined || arg0.field_1815 === undefined || arg0.field_1816 === undefined) {
        throw new Error('1679 ');
    }
    var1 = arg0.field_1809;
    var2 = arg0.field_1810;
    var8 = arg0.field_1811;
    var11 = arg0.field_1812;
    var10 = var11;
    var3 = arg0.field_1814;
    var6 = arg0.field_1815;
    var4 = arg0.field_1816;
    if (arg0.field_1813) {
        var12 = Math.floor(Math.random() * var1.length);
        var10 -= Math.floor(Math.random() * var1[var12]);
    } else {
        var12 = 0;
    }
    var13 = var12 + 1;
    if (var13 >= var1.length) {
        var13 = var12;
    }

    const method_7746 = (): void => {
        var13 = var12 + 1;
        if (var13 >= var1.length) {
            if (var3 === -1 && var4) {
                var13 = 0;
            } else {
                var13 -= var3;
            }
            if (var13 < 0 || var13 >= var1.length) {
                var13 = var12;
            }
        }
    };
    const var15: SequencePlayback = {
        // 855 obf: bootstrap.xj._wjx
        method_1572(): boolean {
            return var4;
        },

        // 855 obf: bootstrap.xj._ic
        method_1053(): boolean {
            return var7;
        },

        // 855 obf: bootstrap.xj._bkn
        method_1573(): number {
            return var8;
        },

        // 855 obf: bootstrap.xj._bkp
        method_1574(arg0: number): void {
            var8 = arg0;
        },

        // 855 obf: bootstrap.xj._wjy
        method_1054(): boolean {
            return var8 !== 0;
        },

        // 855 obf: bootstrap.xj._wka
        method_1055(): number {
            return var12;
        },

        // 855 obf: bootstrap.xj._wkc
        method_1057(): number {
            return var13;
        },

        // 855 obf: bootstrap.xj._bel
        method_380(arg0: number, arg1?: number): void {
            var12 = 0;
            var13 = var1.length > 1 ? 1 : 0;
            var10 = arg0;
            var5 = 0;
            var7 = false;
            var8 = arg1 ?? 0;
        },

        // 855 obf: bootstrap.xj._bkm
        method_1575(): void {
            var5 = 0;
        },

        // 855 obf: bootstrap.xj._wke
        method_1576(arg0: number): void {
            var8 = arg0 - var10;
        },

        // 855 obf: bootstrap.xj._jz
        method_356(arg0: number) {
            if (arg0 === var11) {
                return;
            }
            if (var7) {
                return;
            }
            var11 = arg0;
            let var1_2 = var11 - var10;
            if (var8 > 0) {
                if (var8 >= var1_2) {
                    var8 -= var1_2;
                    var10 = var11;
                    return;
                }
                var1_2 -= var8;
                var8 = 0;
            }
            if (var1_2 > 100 && var3 > 0) {
                const var2_2 = var1.length - var3;
                while (var12 < var2_2 && var1_2 > var1[var12]) {
                    var1_2 -= var1[var12];
                    var12++;
                }
                if (var12 >= var2_2) {
                    let var3_2 = 0;
                    for (let var4 = var2_2; var4 < var1.length; var4++) {
                        var3_2 += var1[var4];
                    }
                    if (var2 === AnimationConstants.field_676) {
                        var5 += Math.floor(var1_2 / var3_2);
                    }
                    var1_2 %= var3_2;
                }
                method_7746();
            }
            while (var1_2 > var1[var12]) {
                var1_2 -= var1[var12];
                var12++;
                if (var12 >= var1.length) {
                    if (var3 !== -1 && var2 !== AnimationConstants.field_678) {
                        var12 -= var3;
                        if (var2 === AnimationConstants.field_676) {
                            var5++;
                        }
                    }
                    if (var5 >= var6 || var12 < 0 || var12 >= var1.length) {
                        var7 = true;
                        return;
                    }
                }
                method_7746();
            }
            var10 = var11 - var1_2;
        },

        // 855 obf: bootstrap.xj._wki
        method_1056(): number {
            return var11 - var10;
        }
    };
    return var15;
};
