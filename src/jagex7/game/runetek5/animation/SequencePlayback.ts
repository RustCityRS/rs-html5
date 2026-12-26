import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

// 831 obf: bootstrap.bql
export interface SequencePlayback {
    // 831 obf: bootstrap.bql._wgt
    method_1362: () => boolean;

    // 831 obf: bootstrap.bql._ie
    method_1083: () => boolean;

    // 831 obf: bootstrap.bql._bln
    method_1363: () => number;

    // 831 obf: bootstrap.bql._blp
    method_1364: (arg0: number) => void;

    // 831 obf: bootstrap.bql._wgv
    method_1084: () => boolean;

    // 831 obf: bootstrap.bql._wgw
    method_1085: () => number;

    // 831 obf: bootstrap.bql._wgx
    method_1087: () => number;

    // 831 obf: bootstrap.bql._bfn
    method_154: (arg0: number, arg1?: number) => void;

    // 831 obf: bootstrap.bql._blm
    method_1365: () => void;

    // 831 obf: bootstrap.bql._wgy
    method_1366: (arg0: number) => void;

    // 831 obf: bootstrap.bql._kc
    method_1367: (arg0: number) => undefined;

    // 831 obf: bootstrap.bql._whb
    method_1086: () => number;
}

// 831 obf: bootstrap.bql.a
// 831 obf: bootstrap.bql
export const SequencePlayback = (arg0: {
    // 831 obf: bootstrap._ble
    field_1813: number[];
    // 831 obf: bootstrap._io
    field_1814: number;
    // 831 obf: bootstrap._hw
    field_1815: number;
    // 831 obf: bootstrap._blg
    field_1816: number;
    // 831 obf: bootstrap._bkb
    field_1817: boolean;
    // 831 obf: bootstrap._blh
    field_1818: number;
    // 831 obf: bootstrap._blj
    field_1819: number;
    // 831 obf: bootstrap._bkd
    field_1820: boolean;
}) => {
    let var1: number[] | null = null;
    let var2 = AnimationConstants.field_953;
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

    if (arg0.field_1813 === undefined || arg0.field_1814 === undefined || arg0.field_1815 === undefined || arg0.field_1816 === undefined || arg0.field_1817 === undefined || arg0.field_1818 === undefined || arg0.field_1819 === undefined || arg0.field_1820 === undefined) {
        throw new Error('871 ');
    }
    var1 = arg0.field_1813;
    var2 = arg0.field_1814;
    var8 = arg0.field_1815;
    var11 = arg0.field_1816;
    var10 = var11;
    var3 = arg0.field_1818;
    var6 = arg0.field_1819;
    var4 = arg0.field_1820;
    if (arg0.field_1817) {
        var12 = Math.floor(Math.random() * var1.length);
        var10 -= Math.floor(Math.random() * var1[var12]);
    } else {
        var12 = 0;
    }
    var13 = var12 + 1;
    if (var13 >= var1.length) {
        var13 = var12;
    }

    const method_7769 = (): void => {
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
        // 831 obf: bootstrap.bql._wgt
        method_1362(): boolean {
            return var4;
        },

        // 831 obf: bootstrap.bql._ie
        method_1083(): boolean {
            return var7;
        },

        // 831 obf: bootstrap.bql._bln
        method_1363(): number {
            return var8;
        },

        // 831 obf: bootstrap.bql._blp
        method_1364(arg0: number): void {
            var8 = arg0;
        },

        // 831 obf: bootstrap.bql._wgv
        method_1084(): boolean {
            return var8 !== 0;
        },

        // 831 obf: bootstrap.bql._wgw
        method_1085(): number {
            return var12;
        },

        // 831 obf: bootstrap.bql._wgx
        method_1087(): number {
            return var13;
        },

        // 831 obf: bootstrap.bql._bfn
        method_154(arg0: number, arg1?: number): void {
            var12 = 0;
            var13 = var1.length > 1 ? 1 : 0;
            var10 = arg0;
            var5 = 0;
            var7 = false;
            var8 = arg1 ?? 0;
        },

        // 831 obf: bootstrap.bql._blm
        method_1365(): void {
            var5 = 0;
        },

        // 831 obf: bootstrap.bql._wgy
        method_1366(arg0: number): void {
            var8 = arg0 - var10;
        },

        // 831 obf: bootstrap.bql._kc
        method_1367(arg0: number) {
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
                    if (var2 === AnimationConstants.field_953) {
                        var5 += Math.floor(var1_2 / var3_2);
                    }
                    var1_2 %= var3_2;
                }
                method_7769();
            }
            while (var1_2 > var1[var12]) {
                var1_2 -= var1[var12];
                var12++;
                if (var12 >= var1.length) {
                    if (var3 !== -1 && var2 !== AnimationConstants.field_955) {
                        var12 -= var3;
                        if (var2 === AnimationConstants.field_953) {
                            var5++;
                        }
                    }
                    if (var5 >= var6 || var12 < 0 || var12 >= var1.length) {
                        var7 = true;
                        return;
                    }
                }
                method_7769();
            }
            var10 = var11 - var1_2;
        },

        // 831 obf: bootstrap.bql._whb
        method_1086(): number {
            return var11 - var10;
        }
    };
    return var15;
};
