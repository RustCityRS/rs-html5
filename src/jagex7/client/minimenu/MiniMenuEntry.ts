import { MiniMenuActionType } from './MiniMenuActionType';

// 783 obf: bootstrap.bxg
export interface MiniMenuEntry {
    // 783 obf: bootstrap.bxg._pln
    method_2751: () => string | null;

    // 783 obf: bootstrap.bxg._plp
    method_3626: () => {} | null;

    // 783 obf: bootstrap.bxg._plr
    method_3759: () => { type: number } | null;

    // 783 obf: bootstrap.bxg._pls
    method_3760: (arg0: {
        // 783 obf: bootstrap.type
        type: number;
    }) => void;

    // 783 obf: bootstrap.bxg._cfa
    method_3566: () => number;

    // 783 obf: bootstrap.bxg._plt
    method_2605: () => number;

    // 783 obf: bootstrap.bxg._plu
    method_2604: () => number;

    // 783 obf: bootstrap.bxg._plv
    method_2609: () => number;

    // 783 obf: bootstrap.bxg._plw
    method_3683: () => boolean;

    // 783 obf: bootstrap.bxg._ply
    method_3685: () => boolean;

    // 783 obf: bootstrap.bxg._plz
    method_3761: () => number;

    // 783 obf: bootstrap.bxg._pma
    method_3762: () => boolean;

    // 783 obf: bootstrap.bxg._pmb
    method_3627: () => { length: number } | null;

    // 783 obf: bootstrap.bxg._pmc
    method_3763: (arg0: {
        // 783 obf: bootstrap.length
        length: number;
    }) => void;

    // 783 obf: bootstrap.bxg._pmd
    method_3764: (arg0: unknown) => undefined;

    // 783 obf: bootstrap.bxg._pmf
    method_3684: () => unknown[] | null;

    // 783 obf: bootstrap.bxg._pmh
    method_3765: (arg0: unknown[]) => boolean;
    // 783 obf: bootstrap.bxg._cds
    field_3913: string | null;
    // 783 obf: bootstrap.bxg._cdu
    field_3914: {} | null;

    // 783 obf: bootstrap.bxg._erk
    method_1151: () => {} | null;

    // 783 obf: bootstrap.bxg._bfk
    method_199: () => number;
}

// 783 obf: bootstrap.bxg.a
// 783 obf: bootstrap.bxg
export const MiniMenuEntry = (arg0: {
    // 783 obf: bootstrap._cds
    field_3913: string;
    // 783 obf: bootstrap._cdu
    field_3914: string | null;
    // 783 obf: bootstrap._cdw
    field_3915: unknown;
    // 783 obf: bootstrap._cdy
    field_3916: number;
    // 783 obf: bootstrap._cdz
    field_3917: number;
    // 783 obf: bootstrap._ceb
    field_3918: number;
    // 783 obf: bootstrap._cec
    field_3919: number;
    // 783 obf: bootstrap._cee
    field_3920: number;
    // 783 obf: bootstrap._cef
    field_3921: boolean;
    // 783 obf: bootstrap.otherLevel
    otherLevel: boolean;
    // 783 obf: bootstrap._ceg
    field_3922: number;
    // 783 obf: bootstrap._ceh
    field_3923: boolean;
    // 783 obf: bootstrap._cej
    field_3924: unknown;
}) => {
    let var1: string | null = null;

    let var2: {} | null = null;

    let var3: {
        // 783 obf: bootstrap.type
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
        // 783 obf: bootstrap.length
        length: number;
    } | null = null;

    let var14: unknown[] | null = null;

    const var15 = {
        // 783 obf: bootstrap.bxg._pln
        method_2751() {
            return var1;
        },

        // 783 obf: bootstrap.bxg._plp
        method_3626() {
            return var2;
        },

        // 783 obf: bootstrap.bxg._plr
        method_3759() {
            return var3;
        },

        // 783 obf: bootstrap.bxg._pls
        method_3760(arg0): void {
            var3 = arg0;
        },

        // 783 obf: bootstrap.bxg._cfa
        method_3566(): number {
            return var4;
        },

        // 783 obf: bootstrap.bxg._plt
        method_2605(): number {
            return var6;
        },

        // 783 obf: bootstrap.bxg._plu
        method_2604(): number {
            return var7;
        },

        // 783 obf: bootstrap.bxg._plv
        method_2609(): number {
            return var8;
        },

        // 783 obf: bootstrap.bxg._plw
        method_3683(): boolean {
            return var9;
        },

        // 783 obf: bootstrap.bxg._ply
        method_3685(): boolean {
            return var10;
        },

        // 783 obf: bootstrap.bxg._plz
        method_3761(): number {
            return var11;
        },

        // 783 obf: bootstrap.bxg._pma
        method_3762(): boolean {
            return var12;
        },

        // 783 obf: bootstrap.bxg._pmb
        method_3627() {
            return var13;
        },

        // 783 obf: bootstrap.bxg._pmc
        method_3763(arg0): void {
            var13 = arg0;
        },

        // 783 obf: bootstrap.bxg._pmd
        method_3764(arg0: unknown) {
            if (var14 === null) {
                var14 = [arg0];
                return;
            }
            var14.push(arg0);
        },

        // 783 obf: bootstrap.bxg._pmf
        method_3684() {
            return var14;
        },

        // 783 obf: bootstrap.bxg._pmh
        method_3765(arg0: unknown[]): boolean {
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
            // 783 obf: bootstrap.type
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
        throw new Error('1602 ');
    }
    var15.method_1151 = () => {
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
                            // 783 obf: bootstrap.length
                            length: number;
                        }
                    ) => {} | null;
                }
            ).concat(' ', var13);
        }
        return var1_2;
    };
    const var16 = var15.method_1151;
    var15.method_199 = () => {
        const var1 = var3!.type;
        return var1 ?? MiniMenuActionType.field_2748;
    };
    return var15;
};
