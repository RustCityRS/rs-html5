import { MiniMenuActionType } from './MiniMenuActionType';

// 854 obf: bootstrap.eh
export interface MiniMenuEntry {
    // 854 obf: bootstrap.eh._qlo
    method_3668: () => string | null;

    // 854 obf: bootstrap.eh._qlp
    method_3667: () => {} | null;

    // 854 obf: bootstrap.eh._qlr
    method_3987: () => { type: number } | null;

    // 854 obf: bootstrap.eh._qlt
    method_3988: (arg0: {
        // 854 obf: bootstrap.type
        type: number;
    }) => void;

    // 854 obf: bootstrap.eh._cfo
    method_3529: () => number;

    // 854 obf: bootstrap.eh._qlv
    method_3265: () => number;

    // 854 obf: bootstrap.eh._qlw
    method_3264: () => number;

    // 854 obf: bootstrap.eh._qlx
    method_3269: () => number;

    // 854 obf: bootstrap.eh._qly
    method_3227: () => boolean;

    // 854 obf: bootstrap.eh._qlz
    method_3229: () => boolean;

    // 854 obf: bootstrap.eh._qma
    method_3989: () => number;

    // 854 obf: bootstrap.eh._qmc
    method_3990: () => boolean;

    // 854 obf: bootstrap.eh._qmd
    method_3669: () => { length: number } | null;

    // 854 obf: bootstrap.eh._qmf
    method_3991: (arg0: {
        // 854 obf: bootstrap.length
        length: number;
    }) => void;

    // 854 obf: bootstrap.eh._qmg
    method_3992: (arg0: unknown) => undefined;

    // 854 obf: bootstrap.eh._qmi
    method_3228: () => unknown[] | null;

    // 854 obf: bootstrap.eh._qmk
    method_3993: (arg0: unknown[]) => boolean;
    // 854 obf: bootstrap.eh._cek
    field_4147: string | null;
    // 854 obf: bootstrap.eh._cem
    field_4148: {} | null;

    // 854 obf: bootstrap.eh._euk
    method_1339: () => {} | null;

    // 854 obf: bootstrap.eh._ye
    method_353: () => number;
}

// 854 obf: bootstrap.eh.a
// 854 obf: bootstrap.eh
export const MiniMenuEntry = (arg0: {
    // 854 obf: bootstrap._cek
    field_4147: string;
    // 854 obf: bootstrap._cem
    field_4148: string | null;
    // 854 obf: bootstrap._cen
    field_4149: unknown;
    // 854 obf: bootstrap._cep
    field_4150: number;
    // 854 obf: bootstrap._ceq
    field_4151: number;
    // 854 obf: bootstrap._cer
    field_4152: number;
    // 854 obf: bootstrap._ces
    field_4153: number;
    // 854 obf: bootstrap._cet
    field_4154: number;
    // 854 obf: bootstrap._ceu
    field_4155: boolean;
    // 854 obf: bootstrap.otherLevel
    otherLevel: boolean;
    // 854 obf: bootstrap._cew
    field_4156: number;
    // 854 obf: bootstrap._cex
    field_4157: boolean;
    // 854 obf: bootstrap._cez
    field_4158: unknown;
}) => {
    let var1: string | null = null;

    let var2: {} | null = null;

    let var3: {
        // 854 obf: bootstrap.type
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
        // 854 obf: bootstrap.length
        length: number;
    } | null = null;

    let var14: unknown[] | null = null;

    const var15 = {
        // 854 obf: bootstrap.eh._qlo
        method_3668() {
            return var1;
        },

        // 854 obf: bootstrap.eh._qlp
        method_3667() {
            return var2;
        },

        // 854 obf: bootstrap.eh._qlr
        method_3987() {
            return var3;
        },

        // 854 obf: bootstrap.eh._qlt
        method_3988(arg0): void {
            var3 = arg0;
        },

        // 854 obf: bootstrap.eh._cfo
        method_3529(): number {
            return var4;
        },

        // 854 obf: bootstrap.eh._qlv
        method_3265(): number {
            return var6;
        },

        // 854 obf: bootstrap.eh._qlw
        method_3264(): number {
            return var7;
        },

        // 854 obf: bootstrap.eh._qlx
        method_3269(): number {
            return var8;
        },

        // 854 obf: bootstrap.eh._qly
        method_3227(): boolean {
            return var9;
        },

        // 854 obf: bootstrap.eh._qlz
        method_3229(): boolean {
            return var10;
        },

        // 854 obf: bootstrap.eh._qma
        method_3989(): number {
            return var11;
        },

        // 854 obf: bootstrap.eh._qmc
        method_3990(): boolean {
            return var12;
        },

        // 854 obf: bootstrap.eh._qmd
        method_3669() {
            return var13;
        },

        // 854 obf: bootstrap.eh._qmf
        method_3991(arg0): void {
            var13 = arg0;
        },

        // 854 obf: bootstrap.eh._qmg
        method_3992(arg0: unknown) {
            if (var14 === null) {
                var14 = [arg0];
                return;
            }
            var14.push(arg0);
        },

        // 854 obf: bootstrap.eh._qmi
        method_3228() {
            return var14;
        },

        // 854 obf: bootstrap.eh._qmk
        method_3993(arg0: unknown[]): boolean {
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
    if (arg0.field_4147 !== undefined && arg0.field_4148 !== undefined && arg0.field_4149 !== undefined && arg0.field_4150 !== undefined && arg0.field_4151 !== undefined && arg0.field_4152 !== undefined && arg0.field_4153 !== undefined && arg0.field_4154 !== undefined && arg0.field_4155 !== undefined && arg0.otherLevel !== undefined && arg0.field_4156 !== undefined && arg0.field_4157 !== undefined && arg0.field_4158 !== undefined) {
        var1 = arg0.field_4147;
        var15.field_4147 = var1;
        var2 = arg0.field_4148;
        var15.field_4148 = var2;
        var3 = arg0.field_4149 as {
            // 854 obf: bootstrap.type
            type: number;
        } | null;
        var4 = arg0.field_4150;
        var5 = arg0.field_4151;
        var6 = arg0.field_4152;
        var7 = arg0.field_4153;
        var8 = arg0.field_4154;
        var9 = arg0.field_4155;
        var10 = arg0.otherLevel;
        var11 = arg0.field_4156;
        var12 = arg0.field_4157;
        var14 = arg0.field_4158 as unknown[] | null;
    } else {
        throw new Error('1723 ');
    }
    var15.method_1339 = () => {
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
                            // 854 obf: bootstrap.length
                            length: number;
                        }
                    ) => {} | null;
                }
            ).concat(' ', var13);
        }
        return var1_2;
    };
    const var16 = var15.method_1339;
    var15.method_353 = () => {
        const var1 = var3!.type;
        return var1 ?? MiniMenuActionType.field_2727;
    };
    return var15;
};
