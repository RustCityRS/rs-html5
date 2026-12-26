import { MiniMenuActionType } from './MiniMenuActionType';

// 789 obf: bootstrap.bja
export interface MiniMenuEntry {
    // 789 obf: bootstrap.bja._ptq
    method_3195: () => string | null;

    // 789 obf: bootstrap.bja._ptr
    method_3564: () => {} | null;

    // 789 obf: bootstrap.bja._ptt
    method_3576: () => { type: number } | null;

    // 789 obf: bootstrap.bja._ptu
    method_3658: (arg0: {
        // 789 obf: bootstrap.type
        type: number;
    }) => void;

    // 789 obf: bootstrap.bja._cfp
    method_3500: () => number;

    // 789 obf: bootstrap.bja._ptw
    method_2800: () => number;

    // 789 obf: bootstrap.bja._pty
    method_2799: () => number;

    // 789 obf: bootstrap.bja._pua
    method_2804: () => number;

    // 789 obf: bootstrap.bja._puc
    method_3659: () => boolean;

    // 789 obf: bootstrap.bja._pue
    method_3660: () => boolean;

    // 789 obf: bootstrap.bja._puf
    method_3661: () => number;

    // 789 obf: bootstrap.bja._pug
    method_3662: () => boolean;

    // 789 obf: bootstrap.bja._pui
    method_3565: () => { length: number } | null;

    // 789 obf: bootstrap.bja._puj
    method_3663: (arg0: {
        // 789 obf: bootstrap.length
        length: number;
    }) => void;

    // 789 obf: bootstrap.bja._puk
    method_3664: (arg0: unknown) => undefined;

    // 789 obf: bootstrap.bja._pul
    method_3665: () => unknown[] | null;

    // 789 obf: bootstrap.bja._pun
    method_3666: (arg0: unknown[]) => boolean;
    // 789 obf: bootstrap.bja._cej
    field_3913: string | null;
    // 789 obf: bootstrap.bja._cel
    field_3914: {} | null;

    // 789 obf: bootstrap.bja._etz
    method_931: () => {} | null;

    // 789 obf: bootstrap.bja._bfh
    method_1072: () => number;
}

// 789 obf: bootstrap.bja.a
// 789 obf: bootstrap.bja
export const MiniMenuEntry = (arg0: {
    // 789 obf: bootstrap._cej
    field_3913: string;
    // 789 obf: bootstrap._cel
    field_3914: string | null;
    // 789 obf: bootstrap._cen
    field_3915: unknown;
    // 789 obf: bootstrap._ceo
    field_3916: number;
    // 789 obf: bootstrap._ceq
    field_3917: number;
    // 789 obf: bootstrap._cer
    field_3918: number;
    // 789 obf: bootstrap._ces
    field_3919: number;
    // 789 obf: bootstrap._cet
    field_3920: number;
    // 789 obf: bootstrap._cev
    field_3921: boolean;
    // 789 obf: bootstrap.otherLevel
    otherLevel: boolean;
    // 789 obf: bootstrap._cew
    field_3922: number;
    // 789 obf: bootstrap._cex
    field_3923: boolean;
    // 789 obf: bootstrap._cey
    field_3924: unknown;
}) => {
    let var1: string | null = null;

    let var2: {} | null = null;

    let var3: {
        // 789 obf: bootstrap.type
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
        // 789 obf: bootstrap.length
        length: number;
    } | null = null;

    let var14: unknown[] | null = null;

    const var15 = {
        // 789 obf: bootstrap.bja._ptq
        method_3195() {
            return var1;
        },

        // 789 obf: bootstrap.bja._ptr
        method_3564() {
            return var2;
        },

        // 789 obf: bootstrap.bja._ptt
        method_3576() {
            return var3;
        },

        // 789 obf: bootstrap.bja._ptu
        method_3658(arg0): void {
            var3 = arg0;
        },

        // 789 obf: bootstrap.bja._cfp
        method_3500(): number {
            return var4;
        },

        // 789 obf: bootstrap.bja._ptw
        method_2800(): number {
            return var6;
        },

        // 789 obf: bootstrap.bja._pty
        method_2799(): number {
            return var7;
        },

        // 789 obf: bootstrap.bja._pua
        method_2804(): number {
            return var8;
        },

        // 789 obf: bootstrap.bja._puc
        method_3659(): boolean {
            return var9;
        },

        // 789 obf: bootstrap.bja._pue
        method_3660(): boolean {
            return var10;
        },

        // 789 obf: bootstrap.bja._puf
        method_3661(): number {
            return var11;
        },

        // 789 obf: bootstrap.bja._pug
        method_3662(): boolean {
            return var12;
        },

        // 789 obf: bootstrap.bja._pui
        method_3565() {
            return var13;
        },

        // 789 obf: bootstrap.bja._puj
        method_3663(arg0): void {
            var13 = arg0;
        },

        // 789 obf: bootstrap.bja._puk
        method_3664(arg0: unknown) {
            if (var14 === null) {
                var14 = [arg0];
                return;
            }
            var14.push(arg0);
        },

        // 789 obf: bootstrap.bja._pul
        method_3665() {
            return var14;
        },

        // 789 obf: bootstrap.bja._pun
        method_3666(arg0: unknown[]): boolean {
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
    if (arg0.field_3913 !== undefined && arg0.field_3914 !== undefined && arg0.field_3915 !== undefined && arg0.field_3916 !== undefined && arg0.field_3917 !== undefined && arg0.field_3918 !== undefined && arg0.field_3919 !== undefined && arg0.field_3920 !== undefined && arg0.field_3921 !== undefined && arg0.otherLevel !== undefined && arg0.field_3922 !== undefined && arg0.field_3923 !== undefined && arg0.field_3924 !== undefined) {
        var1 = arg0.field_3913;
        var15.field_3913 = var1;
        var2 = arg0.field_3914;
        var15.field_3914 = var2;
        var3 = arg0.field_3915 as {
            // 789 obf: bootstrap.type
            type: number;
        } | null;
        var4 = arg0.field_3916;
        var5 = arg0.field_3917;
        var6 = arg0.field_3918;
        var7 = arg0.field_3919;
        var8 = arg0.field_3920;
        var9 = arg0.field_3921;
        var10 = arg0.otherLevel;
        var11 = arg0.field_3922;
        var12 = arg0.field_3923;
        var14 = arg0.field_3924 as unknown[] | null;
    } else {
        throw new Error('1143 ');
    }
    var15.method_931 = () => {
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
                            // 789 obf: bootstrap.length
                            length: number;
                        }
                    ) => {} | null;
                }
            ).concat(' ', var13);
        }
        return var1_2;
    };
    const var16 = var15.method_931;
    var15.method_1072 = () => {
        const var1 = var3!.type;
        return var1 ?? MiniMenuActionType.field_3072;
    };
    return var15;
};
