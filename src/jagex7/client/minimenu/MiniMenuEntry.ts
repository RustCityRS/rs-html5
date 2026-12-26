import { MiniMenuActionType } from './MiniMenuActionType';

// 858 obf: bootstrap.bfo
export interface MiniMenuEntry {
    // 858 obf: bootstrap.bfo._qkq
    method_2566: () => string | null;

    // 858 obf: bootstrap.bfo._qkr
    method_2565: () => {} | null;

    // 858 obf: bootstrap.bfo._qkt
    method_2644: () => { type: number } | null;

    // 858 obf: bootstrap.bfo._qkv
    method_2648: (arg0: {
        // 858 obf: bootstrap.type
        type: number;
    }) => void;

    // 858 obf: bootstrap.bfo._cgo
    method_2441: () => number;

    // 858 obf: bootstrap.bfo._qkx
    method_2540: () => number;

    // 858 obf: bootstrap.bfo._qky
    method_2539: () => number;

    // 858 obf: bootstrap.bfo._qla
    method_2543: () => number;

    // 858 obf: bootstrap.bfo._qlb
    method_2623: () => boolean;

    // 858 obf: bootstrap.bfo._qlc
    method_2625: () => boolean;

    // 858 obf: bootstrap.bfo._qld
    method_2649: () => number;

    // 858 obf: bootstrap.bfo._qle
    method_2650: () => boolean;

    // 858 obf: bootstrap.bfo._qlf
    method_2567: () => { length: number } | null;

    // 858 obf: bootstrap.bfo._qlg
    method_2651: (arg0: {
        // 858 obf: bootstrap.length
        length: number;
    }) => void;

    // 858 obf: bootstrap.bfo._qli
    method_2652: (arg0: unknown) => undefined;

    // 858 obf: bootstrap.bfo._qlk
    method_2624: () => unknown[] | null;

    // 858 obf: bootstrap.bfo._qlm
    method_2653: (arg0: unknown[]) => boolean;
    // 858 obf: bootstrap.bfo._cfh
    opbase: string | null;
    // 858 obf: bootstrap.bfo._cfj
    option: {} | null;

    // 858 obf: bootstrap.bfo._ets
    method_909: () => {} | null;

    // 858 obf: bootstrap.bfo._xu
    method_33: () => number;
}

// 858 obf: bootstrap.bfo.a
// 858 obf: bootstrap.bfo
export const MiniMenuEntry = (arg0: {
    // 858 obf: bootstrap._cfh
    opbase: string;
    // 858 obf: bootstrap._cfj
    option: string | null;
    // 858 obf: bootstrap._cfk
    optype: unknown;
    // 858 obf: bootstrap._cfl
    opcursor: number;
    // 858 obf: bootstrap._cfm
    field_2156: number;
    // 858 obf: bootstrap._cfn
    field_2157: number;
    // 858 obf: bootstrap._cfo
    field_2158: number;
    // 858 obf: bootstrap._cfq
    field_2159: number;
    // 858 obf: bootstrap._cfs
    field_2160: boolean;
    // 858 obf: bootstrap.otherLevel
    otherLevel: boolean;
    // 858 obf: bootstrap._cft
    field_2161: number;
    // 858 obf: bootstrap._cfu
    field_2162: boolean;
    // 858 obf: bootstrap._cfv
    field_2163: unknown;
}) => {
    let var1: string | null = null;

    let var2: {} | null = null;

    let var3: {
        // 858 obf: bootstrap.type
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
        // 858 obf: bootstrap.length
        length: number;
    } | null = null;

    let var14: unknown[] | null = null;

    const var15 = {
        // 858 obf: bootstrap.bfo._qkq
        method_2566() {
            return var1;
        },

        // 858 obf: bootstrap.bfo._qkr
        method_2565() {
            return var2;
        },

        // 858 obf: bootstrap.bfo._qkt
        method_2644() {
            return var3;
        },

        // 858 obf: bootstrap.bfo._qkv
        method_2648(arg0): void {
            var3 = arg0;
        },

        // 858 obf: bootstrap.bfo._cgo
        method_2441(): number {
            return var4;
        },

        // 858 obf: bootstrap.bfo._qkx
        method_2540(): number {
            return var6;
        },

        // 858 obf: bootstrap.bfo._qky
        method_2539(): number {
            return var7;
        },

        // 858 obf: bootstrap.bfo._qla
        method_2543(): number {
            return var8;
        },

        // 858 obf: bootstrap.bfo._qlb
        method_2623(): boolean {
            return var9;
        },

        // 858 obf: bootstrap.bfo._qlc
        method_2625(): boolean {
            return var10;
        },

        // 858 obf: bootstrap.bfo._qld
        method_2649(): number {
            return var11;
        },

        // 858 obf: bootstrap.bfo._qle
        method_2650(): boolean {
            return var12;
        },

        // 858 obf: bootstrap.bfo._qlf
        method_2567() {
            return var13;
        },

        // 858 obf: bootstrap.bfo._qlg
        method_2651(arg0): void {
            var13 = arg0;
        },

        // 858 obf: bootstrap.bfo._qli
        method_2652(arg0: unknown) {
            if (var14 === null) {
                var14 = [arg0];
                return;
            }
            var14.push(arg0);
        },

        // 858 obf: bootstrap.bfo._qlk
        method_2624() {
            return var14;
        },

        // 858 obf: bootstrap.bfo._qlm
        method_2653(arg0: unknown[]): boolean {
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
    if (arg0.opbase !== undefined && arg0.option !== undefined && arg0.optype !== undefined && arg0.opcursor !== undefined && arg0.field_2156 !== undefined && arg0.field_2157 !== undefined && arg0.field_2158 !== undefined && arg0.field_2159 !== undefined && arg0.field_2160 !== undefined && arg0.otherLevel !== undefined && arg0.field_2161 !== undefined && arg0.field_2162 !== undefined && arg0.field_2163 !== undefined) {
        var1 = arg0.opbase;
        var15.opbase = var1;
        var2 = arg0.option;
        var15.option = var2;
        var3 = arg0.optype as {
            // 858 obf: bootstrap.type
            type: number;
        } | null;
        var4 = arg0.opcursor;
        var5 = arg0.field_2156;
        var6 = arg0.field_2157;
        var7 = arg0.field_2158;
        var8 = arg0.field_2159;
        var9 = arg0.field_2160;
        var10 = arg0.otherLevel;
        var11 = arg0.field_2161;
        var12 = arg0.field_2162;
        var14 = arg0.field_2163 as unknown[] | null;
    } else {
        throw new Error('1587 ');
    }
    var15.method_909 = () => {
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
                            // 858 obf: bootstrap.length
                            length: number;
                        }
                    ) => {} | null;
                }
            ).concat(' ', var13);
        }
        return var1_2;
    };
    const var16 = var15.method_909;
    var15.method_33 = () => {
        const var1 = var3!.type;
        return var1 ?? MiniMenuActionType.field_1994;
    };
    return var15;
};
