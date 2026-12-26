import { MiniMenuActionType } from './MiniMenuActionType';

// 831 obf: bootstrap.vf
export interface MiniMenuEntry {
    // 831 obf: bootstrap.vf._qjw
    method_2951: () => string | null;

    // 831 obf: bootstrap.vf._qjx
    method_3713: () => {} | null;

    // 831 obf: bootstrap.vf._qjy
    method_3559: () => { type: number } | null;

    // 831 obf: bootstrap.vf._qka
    method_3714: (arg0: {
        // 831 obf: bootstrap.type
        type: number;
    }) => void;

    // 831 obf: bootstrap.vf._cgh
    method_3715: () => number;

    // 831 obf: bootstrap.vf._qkb
    method_2950: () => number;

    // 831 obf: bootstrap.vf._qkc
    method_2948: () => number;

    // 831 obf: bootstrap.vf._qkd
    method_2949: () => number;

    // 831 obf: bootstrap.vf._qkf
    method_3310: () => boolean;

    // 831 obf: bootstrap.vf._qkh
    method_3312: () => boolean;

    // 831 obf: bootstrap.vf._qkj
    method_3716: () => number;

    // 831 obf: bootstrap.vf._qkl
    method_3717: () => boolean;

    // 831 obf: bootstrap.vf._qkn
    method_3718: () => { length: number } | null;

    // 831 obf: bootstrap.vf._qkp
    method_3719: (arg0: {
        // 831 obf: bootstrap.length
        length: number;
    }) => void;

    // 831 obf: bootstrap.vf._qkq
    method_3720: (arg0: unknown) => undefined;

    // 831 obf: bootstrap.vf._qks
    method_3311: () => unknown[] | null;

    // 831 obf: bootstrap.vf._qku
    method_3721: (arg0: unknown[]) => boolean;
    // 831 obf: bootstrap.vf._cfd
    field_4065: string | null;
    // 831 obf: bootstrap.vf._cff
    field_4066: {} | null;

    // 831 obf: bootstrap.vf._exl
    method_1409: () => {} | null;

    // 831 obf: bootstrap.vf._yn
    method_1163: () => number;
}

// 831 obf: bootstrap.vf.a
// 831 obf: bootstrap.vf
export const MiniMenuEntry = (arg0: {
    // 831 obf: bootstrap._cfd
    field_4065: string;
    // 831 obf: bootstrap._cff
    field_4066: string | null;
    // 831 obf: bootstrap._cfh
    field_4067: unknown;
    // 831 obf: bootstrap._cfj
    field_4068: number;
    // 831 obf: bootstrap._cfk
    field_4069: number;
    // 831 obf: bootstrap._cfl
    field_4070: number;
    // 831 obf: bootstrap._cfn
    field_4071: number;
    // 831 obf: bootstrap._cfp
    field_4072: number;
    // 831 obf: bootstrap._cfq
    field_4073: boolean;
    // 831 obf: bootstrap.otherLevel
    otherLevel: boolean;
    // 831 obf: bootstrap._cfr
    field_4074: number;
    // 831 obf: bootstrap._cfs
    field_4075: boolean;
    // 831 obf: bootstrap._cft
    field_4076: unknown;
}) => {
    let var1: string | null = null;

    let var2: {} | null = null;

    let var3: {
        // 831 obf: bootstrap.type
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
        // 831 obf: bootstrap.length
        length: number;
    } | null = null;

    let var14: unknown[] | null = null;

    const var15 = {
        // 831 obf: bootstrap.vf._qjw
        method_2951() {
            return var1;
        },

        // 831 obf: bootstrap.vf._qjx
        method_3713() {
            return var2;
        },

        // 831 obf: bootstrap.vf._qjy
        method_3559() {
            return var3;
        },

        // 831 obf: bootstrap.vf._qka
        method_3714(arg0): void {
            var3 = arg0;
        },

        // 831 obf: bootstrap.vf._cgh
        method_3715(): number {
            return var4;
        },

        // 831 obf: bootstrap.vf._qkb
        method_2950(): number {
            return var6;
        },

        // 831 obf: bootstrap.vf._qkc
        method_2948(): number {
            return var7;
        },

        // 831 obf: bootstrap.vf._qkd
        method_2949(): number {
            return var8;
        },

        // 831 obf: bootstrap.vf._qkf
        method_3310(): boolean {
            return var9;
        },

        // 831 obf: bootstrap.vf._qkh
        method_3312(): boolean {
            return var10;
        },

        // 831 obf: bootstrap.vf._qkj
        method_3716(): number {
            return var11;
        },

        // 831 obf: bootstrap.vf._qkl
        method_3717(): boolean {
            return var12;
        },

        // 831 obf: bootstrap.vf._qkn
        method_3718() {
            return var13;
        },

        // 831 obf: bootstrap.vf._qkp
        method_3719(arg0): void {
            var13 = arg0;
        },

        // 831 obf: bootstrap.vf._qkq
        method_3720(arg0: unknown) {
            if (var14 === null) {
                var14 = [arg0];
                return;
            }
            var14.push(arg0);
        },

        // 831 obf: bootstrap.vf._qks
        method_3311() {
            return var14;
        },

        // 831 obf: bootstrap.vf._qku
        method_3721(arg0: unknown[]): boolean {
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
    if (arg0.field_4065 !== undefined && arg0.field_4066 !== undefined && arg0.field_4067 !== undefined && arg0.field_4068 !== undefined && arg0.field_4069 !== undefined && arg0.field_4070 !== undefined && arg0.field_4071 !== undefined && arg0.field_4072 !== undefined && arg0.field_4073 !== undefined && arg0.otherLevel !== undefined && arg0.field_4074 !== undefined && arg0.field_4075 !== undefined && arg0.field_4076 !== undefined) {
        var1 = arg0.field_4065;
        var15.field_4065 = var1;
        var2 = arg0.field_4066;
        var15.field_4066 = var2;
        var3 = arg0.field_4067 as {
            // 831 obf: bootstrap.type
            type: number;
        } | null;
        var4 = arg0.field_4068;
        var5 = arg0.field_4069;
        var6 = arg0.field_4070;
        var7 = arg0.field_4071;
        var8 = arg0.field_4072;
        var9 = arg0.field_4073;
        var10 = arg0.otherLevel;
        var11 = arg0.field_4074;
        var12 = arg0.field_4075;
        var14 = arg0.field_4076 as unknown[] | null;
    } else {
        throw new Error('718 ');
    }
    var15.method_1409 = () => {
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
                            // 831 obf: bootstrap.length
                            length: number;
                        }
                    ) => {} | null;
                }
            ).concat(' ', var13);
        }
        return var1_2;
    };
    const var16 = var15.method_1409;
    var15.method_1163 = () => {
        const var1 = var3!.type;
        return var1 ?? MiniMenuActionType.field_293;
    };
    return var15;
};
