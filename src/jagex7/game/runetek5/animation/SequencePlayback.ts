import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

// 822 obf: bootstrap.cbp
export interface SequencePlayback {
    // 822 obf: bootstrap.cbp._vwr
    method_1043: () => boolean;

    // 822 obf: bootstrap.cbp._ic
    method_1044: () => boolean;

    // 822 obf: bootstrap.cbp._bku
    method_1045: () => number;

    // 822 obf: bootstrap.cbp._bkw
    method_1046: (arg0: number) => void;

    // 822 obf: bootstrap.cbp._vws
    method_1047: () => boolean;

    // 822 obf: bootstrap.cbp._vwu
    method_1048: () => number;

    // 822 obf: bootstrap.cbp._vwv
    method_1049: () => number;

    // 822 obf: bootstrap.cbp._bkr
    method_33: (arg0: number, arg1?: number) => void;

    // 822 obf: bootstrap.cbp._bks
    method_1050: () => void;

    // 822 obf: bootstrap.cbp._vwx
    method_1051: (arg0: number) => void;

    // 822 obf: bootstrap.cbp._kd
    method_1052: (arg0: number) => undefined;

    // 822 obf: bootstrap.cbp._vxc
    method_1053: () => number;
}

// 822 obf: bootstrap.cbp.a
// 822 obf: bootstrap.cbp
export const SequencePlayback = (arg0: {
    // 822 obf: bootstrap._bkl
    field_1060: number[];
    // 822 obf: bootstrap._it
    field_1061: number;
    // 822 obf: bootstrap._hv
    field_1062: number;
    // 822 obf: bootstrap._bkm
    field_1063: number;
    // 822 obf: bootstrap._bjf
    field_1064: boolean;
    // 822 obf: bootstrap._bkn
    field_1065: number;
    // 822 obf: bootstrap._bko
    field_1066: number;
    // 822 obf: bootstrap._bjg
    field_1067: boolean;
}) => {
    let var1: number[] | null = null;
    let var2 = AnimationConstants.field_423;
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

    if (arg0.field_1060 === undefined || arg0.field_1061 === undefined || arg0.field_1062 === undefined || arg0.field_1063 === undefined || arg0.field_1064 === undefined || arg0.field_1065 === undefined || arg0.field_1066 === undefined || arg0.field_1067 === undefined) {
        throw new Error('1609 ');
    }
    var1 = arg0.field_1060;
    var2 = arg0.field_1061;
    var8 = arg0.field_1062;
    var11 = arg0.field_1063;
    var10 = var11;
    var3 = arg0.field_1065;
    var6 = arg0.field_1066;
    var4 = arg0.field_1067;
    if (arg0.field_1064) {
        var12 = Math.floor(Math.random() * var1.length);
        var10 -= Math.floor(Math.random() * var1[var12]);
    } else {
        var12 = 0;
    }
    var13 = var12 + 1;
    if (var13 >= var1.length) {
        var13 = var12;
    }

    const method_7662 = (): void => {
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
        // 822 obf: bootstrap.cbp._vwr
        method_1043(): boolean {
            return var4;
        },

        // 822 obf: bootstrap.cbp._ic
        method_1044(): boolean {
            return var7;
        },

        // 822 obf: bootstrap.cbp._bku
        method_1045(): number {
            return var8;
        },

        // 822 obf: bootstrap.cbp._bkw
        method_1046(arg0: number): void {
            var8 = arg0;
        },

        // 822 obf: bootstrap.cbp._vws
        method_1047(): boolean {
            return var8 !== 0;
        },

        // 822 obf: bootstrap.cbp._vwu
        method_1048(): number {
            return var12;
        },

        // 822 obf: bootstrap.cbp._vwv
        method_1049(): number {
            return var13;
        },

        // 822 obf: bootstrap.cbp._bkr
        method_33(arg0: number, arg1?: number): void {
            var12 = 0;
            var13 = var1.length > 1 ? 1 : 0;
            var10 = arg0;
            var5 = 0;
            var7 = false;
            var8 = arg1 ?? 0;
        },

        // 822 obf: bootstrap.cbp._bks
        method_1050(): void {
            var5 = 0;
        },

        // 822 obf: bootstrap.cbp._vwx
        method_1051(arg0: number): void {
            var8 = arg0 - var10;
        },

        // 822 obf: bootstrap.cbp._kd
        method_1052(arg0: number) {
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
                    if (var2 === AnimationConstants.field_423) {
                        var5 += Math.floor(var1_2 / var3_2);
                    }
                    var1_2 %= var3_2;
                }
                method_7662();
            }
            while (var1_2 > var1[var12]) {
                var1_2 -= var1[var12];
                var12++;
                if (var12 >= var1.length) {
                    if (var3 !== -1 && var2 !== AnimationConstants.field_425) {
                        var12 -= var3;
                        if (var2 === AnimationConstants.field_423) {
                            var5++;
                        }
                    }
                    if (var5 >= var6 || var12 < 0 || var12 >= var1.length) {
                        var7 = true;
                        return;
                    }
                }
                method_7662();
            }
            var10 = var11 - var1_2;
        },

        // 822 obf: bootstrap.cbp._vxc
        method_1053(): number {
            return var11 - var10;
        }
    };
    return var15;
};
