import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

// 854 obf: bootstrap.bdr
export interface SequencePlayback {
    // 854 obf: bootstrap.bdr._wkj
    method_1587: () => boolean;

    // 854 obf: bootstrap.bdr._ir
    method_789: () => boolean;

    // 854 obf: bootstrap.bdr._bkt
    method_1588: () => number;

    // 854 obf: bootstrap.bdr._bkv
    method_1589: (arg0: number) => void;

    // 854 obf: bootstrap.bdr._wkk
    method_790: () => boolean;

    // 854 obf: bootstrap.bdr._wkm
    method_791: () => number;

    // 854 obf: bootstrap.bdr._wkn
    method_793: () => number;

    // 854 obf: bootstrap.bdr._beq
    method_64: (arg0: number, arg1?: number) => void;

    // 854 obf: bootstrap.bdr._bkr
    method_1590: () => void;

    // 854 obf: bootstrap.bdr._wkp
    method_1591: (arg0: number) => void;

    // 854 obf: bootstrap.bdr._kf
    method_87: (arg0: number) => undefined;

    // 854 obf: bootstrap.bdr._wkt
    method_792: () => number;
}

// 854 obf: bootstrap.bdr.a
// 854 obf: bootstrap.bdr
export const SequencePlayback = (arg0: {
    // 854 obf: bootstrap._bki
    field_1653: number[];
    // 854 obf: bootstrap._ja
    field_1654: number;
    // 854 obf: bootstrap._ia
    field_1655: number;
    // 854 obf: bootstrap._bkk
    field_1656: number;
    // 854 obf: bootstrap._bjg
    field_1657: boolean;
    // 854 obf: bootstrap._bkm
    field_1658: number;
    // 854 obf: bootstrap._bko
    field_1659: number;
    // 854 obf: bootstrap._bjh
    field_1660: boolean;
}) => {
    let var1: number[] | null = null;
    let var2 = AnimationConstants.field_353;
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

    if (arg0.field_1653 === undefined || arg0.field_1654 === undefined || arg0.field_1655 === undefined || arg0.field_1656 === undefined || arg0.field_1657 === undefined || arg0.field_1658 === undefined || arg0.field_1659 === undefined || arg0.field_1660 === undefined) {
        throw new Error('1888 ');
    }
    var1 = arg0.field_1653;
    var2 = arg0.field_1654;
    var8 = arg0.field_1655;
    var11 = arg0.field_1656;
    var10 = var11;
    var3 = arg0.field_1658;
    var6 = arg0.field_1659;
    var4 = arg0.field_1660;
    if (arg0.field_1657) {
        var12 = Math.floor(Math.random() * var1.length);
        var10 -= Math.floor(Math.random() * var1[var12]);
    } else {
        var12 = 0;
    }
    var13 = var12 + 1;
    if (var13 >= var1.length) {
        var13 = var12;
    }

    const method_7825 = (): void => {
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
        // 854 obf: bootstrap.bdr._wkj
        method_1587(): boolean {
            return var4;
        },

        // 854 obf: bootstrap.bdr._ir
        method_789(): boolean {
            return var7;
        },

        // 854 obf: bootstrap.bdr._bkt
        method_1588(): number {
            return var8;
        },

        // 854 obf: bootstrap.bdr._bkv
        method_1589(arg0: number): void {
            var8 = arg0;
        },

        // 854 obf: bootstrap.bdr._wkk
        method_790(): boolean {
            return var8 !== 0;
        },

        // 854 obf: bootstrap.bdr._wkm
        method_791(): number {
            return var12;
        },

        // 854 obf: bootstrap.bdr._wkn
        method_793(): number {
            return var13;
        },

        // 854 obf: bootstrap.bdr._beq
        method_64(arg0: number, arg1?: number): void {
            var12 = 0;
            var13 = var1.length > 1 ? 1 : 0;
            var10 = arg0;
            var5 = 0;
            var7 = false;
            var8 = arg1 ?? 0;
        },

        // 854 obf: bootstrap.bdr._bkr
        method_1590(): void {
            var5 = 0;
        },

        // 854 obf: bootstrap.bdr._wkp
        method_1591(arg0: number): void {
            var8 = arg0 - var10;
        },

        // 854 obf: bootstrap.bdr._kf
        method_87(arg0: number) {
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
                    if (var2 === AnimationConstants.field_353) {
                        var5 += Math.floor(var1_2 / var3_2);
                    }
                    var1_2 %= var3_2;
                }
                method_7825();
            }
            while (var1_2 > var1[var12]) {
                var1_2 -= var1[var12];
                var12++;
                if (var12 >= var1.length) {
                    if (var3 !== -1 && var2 !== AnimationConstants.field_355) {
                        var12 -= var3;
                        if (var2 === AnimationConstants.field_353) {
                            var5++;
                        }
                    }
                    if (var5 >= var6 || var12 < 0 || var12 >= var1.length) {
                        var7 = true;
                        return;
                    }
                }
                method_7825();
            }
            var10 = var11 - var1_2;
        },

        // 854 obf: bootstrap.bdr._wkt
        method_792(): number {
            return var11 - var10;
        }
    };
    return var15;
};
