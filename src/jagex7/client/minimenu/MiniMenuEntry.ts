import { MiniMenuActionType } from './MiniMenuActionType';

// 780 obf: bootstrap.bz
export interface MiniMenuEntry {
    // 780 obf: bootstrap.bz._pln
    method_3142: () => string | null;

    // 780 obf: bootstrap.bz._plp
    method_3590: () => {} | null;

    // 780 obf: bootstrap.bz._plr
    method_3591: () => { type: number } | null;

    // 780 obf: bootstrap.bz._pls
    method_3592: (arg0: {
        // 780 obf: bootstrap.type
        type: number;
    }) => void;

    // 780 obf: bootstrap.bz._cfk
    method_2699: () => number;

    // 780 obf: bootstrap.bz._plu
    method_2799: () => number;

    // 780 obf: bootstrap.bz._plw
    method_2798: () => number;

    // 780 obf: bootstrap.bz._ply
    method_2803: () => number;

    // 780 obf: bootstrap.bz._plz
    method_3593: () => boolean;

    // 780 obf: bootstrap.bz._pma
    method_3594: () => boolean;

    // 780 obf: bootstrap.bz._pmc
    method_3595: () => number;

    // 780 obf: bootstrap.bz._pmd
    method_3596: () => boolean;

    // 780 obf: bootstrap.bz._pmf
    method_3597: () => { length: number } | null;

    // 780 obf: bootstrap.bz._pmg
    method_3598: (arg0: {
        // 780 obf: bootstrap.length
        length: number;
    }) => void;

    // 780 obf: bootstrap.bz._pmh
    method_3599: (arg0: unknown) => undefined;

    // 780 obf: bootstrap.bz._pmi
    method_3600: () => unknown[] | null;

    // 780 obf: bootstrap.bz._pmj
    method_3601: (arg0: unknown[]) => boolean;
    // 780 obf: bootstrap.bz._ced
    field_3847: string | null;
    // 780 obf: bootstrap.bz._cef
    field_3848: {} | null;

    // 780 obf: bootstrap.bz._esd
    method_773: () => {} | null;

    // 780 obf: bootstrap.bz._bfv
    method_1099: () => number;
}

// 780 obf: bootstrap.bz.a
// 780 obf: bootstrap.bz
export const MiniMenuEntry = (arg0: {
    // 780 obf: bootstrap._ced
    field_3847: string;
    // 780 obf: bootstrap._cef
    field_3848: string | null;
    // 780 obf: bootstrap._ceg
    field_3849: unknown;
    // 780 obf: bootstrap._cei
    field_3850: number;
    // 780 obf: bootstrap._cej
    field_3851: number;
    // 780 obf: bootstrap._cek
    field_3852: number;
    // 780 obf: bootstrap._cem
    field_3853: number;
    // 780 obf: bootstrap._cen
    field_3854: number;
    // 780 obf: bootstrap._ceo
    field_3855: boolean;
    // 780 obf: bootstrap.otherLevel
    otherLevel: boolean;
    // 780 obf: bootstrap._ceq
    field_3856: number;
    // 780 obf: bootstrap._cer
    field_3857: boolean;
    // 780 obf: bootstrap._ces
    field_3858: unknown;
}) => {
    let var1: string | null = null;

    let var2: {} | null = null;

    let var3: {
        // 780 obf: bootstrap.type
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
        // 780 obf: bootstrap.length
        length: number;
    } | null = null;

    let var14: unknown[] | null = null;

    const var15 = {
        // 780 obf: bootstrap.bz._pln
        method_3142() {
            return var1;
        },

        // 780 obf: bootstrap.bz._plp
        method_3590() {
            return var2;
        },

        // 780 obf: bootstrap.bz._plr
        method_3591() {
            return var3;
        },

        // 780 obf: bootstrap.bz._pls
        method_3592(arg0): void {
            var3 = arg0;
        },

        // 780 obf: bootstrap.bz._cfk
        method_2699(): number {
            return var4;
        },

        // 780 obf: bootstrap.bz._plu
        method_2799(): number {
            return var6;
        },

        // 780 obf: bootstrap.bz._plw
        method_2798(): number {
            return var7;
        },

        // 780 obf: bootstrap.bz._ply
        method_2803(): number {
            return var8;
        },

        // 780 obf: bootstrap.bz._plz
        method_3593(): boolean {
            return var9;
        },

        // 780 obf: bootstrap.bz._pma
        method_3594(): boolean {
            return var10;
        },

        // 780 obf: bootstrap.bz._pmc
        method_3595(): number {
            return var11;
        },

        // 780 obf: bootstrap.bz._pmd
        method_3596(): boolean {
            return var12;
        },

        // 780 obf: bootstrap.bz._pmf
        method_3597() {
            return var13;
        },

        // 780 obf: bootstrap.bz._pmg
        method_3598(arg0): void {
            var13 = arg0;
        },

        // 780 obf: bootstrap.bz._pmh
        method_3599(arg0: unknown) {
            if (var14 === null) {
                var14 = [arg0];
                return;
            }
            var14.push(arg0);
        },

        // 780 obf: bootstrap.bz._pmi
        method_3600() {
            return var14;
        },

        // 780 obf: bootstrap.bz._pmj
        method_3601(arg0: unknown[]): boolean {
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
    if (arg0.field_3847 !== undefined && arg0.field_3848 !== undefined && arg0.field_3849 !== undefined && arg0.field_3850 !== undefined && arg0.field_3851 !== undefined && arg0.field_3852 !== undefined && arg0.field_3853 !== undefined && arg0.field_3854 !== undefined && arg0.field_3855 !== undefined && arg0.otherLevel !== undefined && arg0.field_3856 !== undefined && arg0.field_3857 !== undefined && arg0.field_3858 !== undefined) {
        var1 = arg0.field_3847;
        var15.field_3847 = var1;
        var2 = arg0.field_3848;
        var15.field_3848 = var2;
        var3 = arg0.field_3849 as {
            // 780 obf: bootstrap.type
            type: number;
        } | null;
        var4 = arg0.field_3850;
        var5 = arg0.field_3851;
        var6 = arg0.field_3852;
        var7 = arg0.field_3853;
        var8 = arg0.field_3854;
        var9 = arg0.field_3855;
        var10 = arg0.otherLevel;
        var11 = arg0.field_3856;
        var12 = arg0.field_3857;
        var14 = arg0.field_3858 as unknown[] | null;
    } else {
        throw new Error('1318 ');
    }
    var15.method_773 = () => {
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
                            // 780 obf: bootstrap.length
                            length: number;
                        }
                    ) => {} | null;
                }
            ).concat(' ', var13);
        }
        return var1_2;
    };
    const var16 = var15.method_773;
    var15.method_1099 = () => {
        const var1 = var3!.type;
        return var1 ?? MiniMenuActionType.field_2211;
    };
    return var15;
};
