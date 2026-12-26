import { MiniMenuActionType } from './MiniMenuActionType';

// 822 obf: bootstrap.byp
export interface MiniMenuEntry {
    // 822 obf: bootstrap.byp._qcn
    method_3648: () => string | null;

    // 822 obf: bootstrap.byp._qco
    method_3647: () => {} | null;

    // 822 obf: bootstrap.byp._qcp
    method_3683: () => { type: number } | null;

    // 822 obf: bootstrap.byp._qcr
    method_3686: (arg0: {
        // 822 obf: bootstrap.type
        type: number;
    }) => void;

    // 822 obf: bootstrap.byp._cfh
    method_3314: () => number;

    // 822 obf: bootstrap.byp._qcs
    method_3001: () => number;

    // 822 obf: bootstrap.byp._qcu
    method_3000: () => number;

    // 822 obf: bootstrap.byp._qcv
    method_3005: () => number;

    // 822 obf: bootstrap.byp._qcx
    method_3531: () => boolean;

    // 822 obf: bootstrap.byp._qcy
    method_3533: () => boolean;

    // 822 obf: bootstrap.byp._qda
    method_3687: () => number;

    // 822 obf: bootstrap.byp._qdb
    method_3688: () => boolean;

    // 822 obf: bootstrap.byp._qdd
    method_3649: () => { length: number } | null;

    // 822 obf: bootstrap.byp._qdf
    method_3689: (arg0: {
        // 822 obf: bootstrap.length
        length: number;
    }) => void;

    // 822 obf: bootstrap.byp._qdh
    method_3690: (arg0: unknown) => undefined;

    // 822 obf: bootstrap.byp._qdj
    method_3532: () => unknown[] | null;

    // 822 obf: bootstrap.byp._qdl
    method_3691: (arg0: unknown[]) => boolean;
    // 822 obf: bootstrap.byp._cdy
    field_3745: string | null;
    // 822 obf: bootstrap.byp._cea
    field_3746: {} | null;

    // 822 obf: bootstrap.byp._ewx
    method_790: () => {} | null;

    // 822 obf: bootstrap.byp._xr
    method_24: () => number;
}

// 822 obf: bootstrap.byp.a
// 822 obf: bootstrap.byp
export const MiniMenuEntry = (arg0: {
    // 822 obf: bootstrap._cdy
    field_3745: string;
    // 822 obf: bootstrap._cea
    field_3746: string | null;
    // 822 obf: bootstrap._cec
    field_3747: unknown;
    // 822 obf: bootstrap._ced
    field_3748: number;
    // 822 obf: bootstrap._cef
    field_3749: number;
    // 822 obf: bootstrap._ceg
    field_3750: number;
    // 822 obf: bootstrap._cei
    field_3751: number;
    // 822 obf: bootstrap._cej
    field_3752: number;
    // 822 obf: bootstrap._cek
    field_3753: boolean;
    // 822 obf: bootstrap.otherLevel
    otherLevel: boolean;
    // 822 obf: bootstrap._cem
    field_3754: number;
    // 822 obf: bootstrap._ceo
    field_3755: boolean;
    // 822 obf: bootstrap._ceq
    field_3756: unknown;
}) => {
    let var1: string | null = null;

    let var2: {} | null = null;

    let var3: {
        // 822 obf: bootstrap.type
        type: number;
    } | null = null;

    let var4 = -1;

    let var5 = -1;
    let var6 = -1;

    let var7 = -1;

    let var8 = -1;

    let var9: boolean;

    let var10: boolean;

    let var11: number;

    let var12: boolean;

    let var13: {
        // 822 obf: bootstrap.length
        length: number;
    } | null = null;

    let var14: unknown[] | null = null;

    const var15 = {
        // 822 obf: bootstrap.byp._qcn
        method_3648() {
            return var1;
        },

        // 822 obf: bootstrap.byp._qco
        method_3647() {
            return var2;
        },

        // 822 obf: bootstrap.byp._qcp
        method_3683() {
            return var3;
        },

        // 822 obf: bootstrap.byp._qcr
        method_3686(arg0): void {
            var3 = arg0;
        },

        // 822 obf: bootstrap.byp._cfh
        method_3314(): number {
            return var4;
        },

        // 822 obf: bootstrap.byp._qcs
        method_3001(): number {
            return var6;
        },

        // 822 obf: bootstrap.byp._qcu
        method_3000(): number {
            return var7;
        },

        // 822 obf: bootstrap.byp._qcv
        method_3005(): number {
            return var8;
        },

        // 822 obf: bootstrap.byp._qcx
        method_3531(): boolean {
            return var9;
        },

        // 822 obf: bootstrap.byp._qcy
        method_3533(): boolean {
            return var10;
        },

        // 822 obf: bootstrap.byp._qda
        method_3687(): number {
            return var11;
        },

        // 822 obf: bootstrap.byp._qdb
        method_3688(): boolean {
            return var12;
        },

        // 822 obf: bootstrap.byp._qdd
        method_3649() {
            return var13;
        },

        // 822 obf: bootstrap.byp._qdf
        method_3689(arg0): void {
            var13 = arg0;
        },

        // 822 obf: bootstrap.byp._qdh
        method_3690(arg0: unknown) {
            if (var14 === null) {
                var14 = [arg0];
                return;
            }
            var14.push(arg0);
        },

        // 822 obf: bootstrap.byp._qdj
        method_3532() {
            return var14;
        },

        // 822 obf: bootstrap.byp._qdl
        method_3691(arg0: unknown[]): boolean {
            if (var14 === null && arg0 === null) {
                return true;
            }
            if (var14 === null || arg0 === null) {
                return false;
            }
            if (var14.length !== arg0.length) {
                return false;
            }
            for (let var1 = 0; var1 < var14.length; var1++) {
                if (var14[var1] !== arg0[var1]) {
                    return false;
                }
            }
            return true;
        }
    } as MiniMenuEntry;
    if (arg0.field_3745 !== undefined && arg0.field_3746 !== undefined && arg0.field_3747 !== undefined && arg0.field_3748 !== undefined && arg0.field_3749 !== undefined && arg0.field_3750 !== undefined && arg0.field_3751 !== undefined && arg0.field_3752 !== undefined && arg0.field_3753 !== undefined && arg0.otherLevel !== undefined && arg0.field_3754 !== undefined && arg0.field_3755 !== undefined && arg0.field_3756 !== undefined) {
        var1 = arg0.field_3745;
        var15.field_3745 = var1;
        var2 = arg0.field_3746;
        var15.field_3746 = var2;
        var3 = arg0.field_3747 as {
            // 822 obf: bootstrap.type
            type: number;
        } | null;
        var4 = arg0.field_3748;
        var5 = arg0.field_3749;
        var6 = arg0.field_3750;
        var7 = arg0.field_3751;
        var8 = arg0.field_3752;
        var9 = arg0.field_3753;
        var10 = arg0.otherLevel;
        var11 = arg0.field_3754;
        var12 = arg0.field_3755;
        var14 = arg0.field_3756 as unknown[] | null;
    } else {
        throw new Error('1456 ');
    }
    var15.method_790 = () => {
        let var1_2 = var2;
        if (var1 !== null && var1.length > 0) {
            var1_2 = (var1_2 as typeof var1_2 & { concat: (arg0: string, arg1: string) => {} | null }).concat(' ', var1);
        }
        if (var13 !== null && var13.length > 0) {
            var1_2 = (
                var1_2 as typeof var1_2 & {
                    concat: (
                        arg0: string,
                        arg1: {
                            // 822 obf: bootstrap.length
                            length: number;
                        }
                    ) => {} | null;
                }
            ).concat(' ', var13);
        }
        return var1_2;
    };
    const var16 = var15.method_790;
    var15.method_24 = () => {
        const var1 = var3!.type;
        return var1 ?? MiniMenuActionType.field_3264;
    };
    return var15;
};
