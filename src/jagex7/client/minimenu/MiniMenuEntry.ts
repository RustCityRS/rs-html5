import { MiniMenuActionType } from './MiniMenuActionType';

// 855 obf: bootstrap.bi
export interface MiniMenuEntry {
    // 855 obf: bootstrap.bi._qlr
    method_1127: () => string | null;

    // 855 obf: bootstrap.bi._qls
    method_1128: () => {} | null;

    // 855 obf: bootstrap.bi._qlt
    method_1129: () => { type: number } | null;

    // 855 obf: bootstrap.bi._qlu
    method_1130: (arg0: {
        // 855 obf: bootstrap.type
        type: number;
    }) => void;

    // 855 obf: bootstrap.bi._cfd
    method_1131: () => number;

    // 855 obf: bootstrap.bi._qlv
    method_1132: () => number;

    // 855 obf: bootstrap.bi._qlx
    method_1133: () => number;

    // 855 obf: bootstrap.bi._qlz
    method_1134: () => number;

    // 855 obf: bootstrap.bi._qma
    method_1135: () => boolean;

    // 855 obf: bootstrap.bi._qmb
    method_1136: () => boolean;

    // 855 obf: bootstrap.bi._qmc
    method_1137: () => number;

    // 855 obf: bootstrap.bi._qme
    method_1138: () => boolean;

    // 855 obf: bootstrap.bi._qmf
    method_1139: () => { length: number } | null;

    // 855 obf: bootstrap.bi._qmg
    method_1140: (arg0: {
        // 855 obf: bootstrap.length
        length: number;
    }) => void;

    // 855 obf: bootstrap.bi._qmi
    method_1141: (arg0: unknown) => undefined;

    // 855 obf: bootstrap.bi._qmj
    method_1142: () => unknown[] | null;

    // 855 obf: bootstrap.bi._qml
    method_1143: (arg0: unknown[]) => boolean;
    // 855 obf: bootstrap.bi._cdy
    field_1404: string | null;
    // 855 obf: bootstrap.bi._cea
    field_1405: {} | null;

    // 855 obf: bootstrap.bi._etf
    method_1144: () => {} | null;

    // 855 obf: bootstrap.bi._xs
    method_1145: () => number;
}

// 855 obf: bootstrap.bi.a
// 855 obf: bootstrap.bi
export const MiniMenuEntry = (arg0: {
    // 855 obf: bootstrap._cdy
    field_1404: string;
    // 855 obf: bootstrap._cea
    field_1405: string | null;
    // 855 obf: bootstrap._ceb
    field_1406: unknown;
    // 855 obf: bootstrap._cec
    field_1407: number;
    // 855 obf: bootstrap._cee
    field_1408: number;
    // 855 obf: bootstrap._ceg
    field_1409: number;
    // 855 obf: bootstrap._cei
    field_1410: number;
    // 855 obf: bootstrap._cej
    field_1411: number;
    // 855 obf: bootstrap._cek
    field_1412: boolean;
    // 855 obf: bootstrap.otherLevel
    otherLevel: boolean;
    // 855 obf: bootstrap._cel
    field_1413: number;
    // 855 obf: bootstrap._cen
    field_1414: boolean;
    // 855 obf: bootstrap._ceo
    field_1415: unknown;
}) => {
    let var1: string | null = null;

    let var2: {} | null = null;

    let var3: {
        // 855 obf: bootstrap.type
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
        // 855 obf: bootstrap.length
        length: number;
    } | null = null;

    let var14: unknown[] | null = null;

    const var15 = {
        // 855 obf: bootstrap.bi._qlr
        method_1127() {
            return var1;
        },

        // 855 obf: bootstrap.bi._qls
        method_1128() {
            return var2;
        },

        // 855 obf: bootstrap.bi._qlt
        method_1129() {
            return var3;
        },

        // 855 obf: bootstrap.bi._qlu
        method_1130(arg0): void {
            var3 = arg0;
        },

        // 855 obf: bootstrap.bi._cfd
        method_1131(): number {
            return var4;
        },

        // 855 obf: bootstrap.bi._qlv
        method_1132(): number {
            return var6;
        },

        // 855 obf: bootstrap.bi._qlx
        method_1133(): number {
            return var7;
        },

        // 855 obf: bootstrap.bi._qlz
        method_1134(): number {
            return var8;
        },

        // 855 obf: bootstrap.bi._qma
        method_1135(): boolean {
            return var9;
        },

        // 855 obf: bootstrap.bi._qmb
        method_1136(): boolean {
            return var10;
        },

        // 855 obf: bootstrap.bi._qmc
        method_1137(): number {
            return var11;
        },

        // 855 obf: bootstrap.bi._qme
        method_1138(): boolean {
            return var12;
        },

        // 855 obf: bootstrap.bi._qmf
        method_1139() {
            return var13;
        },

        // 855 obf: bootstrap.bi._qmg
        method_1140(arg0): void {
            var13 = arg0;
        },

        // 855 obf: bootstrap.bi._qmi
        method_1141(arg0: unknown) {
            if (var14 === null) {
                var14 = [arg0];
                return;
            }
            var14.push(arg0);
        },

        // 855 obf: bootstrap.bi._qmj
        method_1142() {
            return var14;
        },

        // 855 obf: bootstrap.bi._qml
        method_1143(arg0: unknown[]): boolean {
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
    if (arg0.field_1404 !== undefined && arg0.field_1405 !== undefined && arg0.field_1406 !== undefined && arg0.field_1407 !== undefined && arg0.field_1408 !== undefined && arg0.field_1409 !== undefined && arg0.field_1410 !== undefined && arg0.field_1411 !== undefined && arg0.field_1412 !== undefined && arg0.otherLevel !== undefined && arg0.field_1413 !== undefined && arg0.field_1414 !== undefined && arg0.field_1415 !== undefined) {
        var1 = arg0.field_1404;
        var15.field_1404 = var1;
        var2 = arg0.field_1405;
        var15.field_1405 = var2;
        var3 = arg0.field_1406 as {
            // 855 obf: bootstrap.type
            type: number;
        } | null;
        var4 = arg0.field_1407;
        var5 = arg0.field_1408;
        var6 = arg0.field_1409;
        var7 = arg0.field_1410;
        var8 = arg0.field_1411;
        var9 = arg0.field_1412;
        var10 = arg0.otherLevel;
        var11 = arg0.field_1413;
        var12 = arg0.field_1414;
        var14 = arg0.field_1415 as unknown[] | null;
    } else {
        throw new Error('1514 ');
    }
    var15.method_1144 = () => {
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
                            // 855 obf: bootstrap.length
                            length: number;
                        }
                    ) => {} | null;
                }
            ).concat(' ', var13);
        }
        return var1_2;
    };
    const var16 = var15.method_1144;
    var15.method_1145 = () => {
        const var1 = var3!.type;
        return var1 ?? MiniMenuActionType.field_1338;
    };
    return var15;
};
