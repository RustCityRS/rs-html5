import { AudioNodeType } from './AudioNodeType';

// 780 obf: bootstrap.dw.a
// 780 obf: bootstrap.dw
export class AudioBuss {
    // 780 obf: bootstrap.dw._nly
    readonly method_597: () => boolean;

    // 780 obf: bootstrap.dw._bfj
    readonly getID: () => number | undefined;

    // 780 obf: bootstrap.dw._nlz
    readonly method_1113: (arg0: number) => void;

    // 780 obf: bootstrap.dw._nmb
    readonly method_1114: () => number | undefined;

    // 780 obf: bootstrap.dw._nmc
    readonly method_1115: () => { method_1099: () => number }[] | undefined;

    // 780 obf: bootstrap.dw._bi
    method_7: (
        arg0: number,
        arg1: number,
        arg2: { method_1099: () => number }[],
        arg3: {
            // 780 obf: bootstrap._pwl
            method_1108: () =>
                | { method_1109: () => number }
                | { method_1110: (arg0: { method_1099: unknown }[], arg1: unknown) => void }
                | { method_1111: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                | { method_1111: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                | { method_1112: (arg0: { method_1099: unknown }[], arg1: number) => void };
        },
        arg4: {
            // 780 obf: bootstrap._kcc
            method_1107: () => number;
            // 780 obf: bootstrap._kca
            field_1183: { value: number };
            // 780 obf: bootstrap._chu
            field_1184: number;
        },
        arg5: unknown
    ) => boolean;

    // 780 obf: bootstrap.dw._nme
    readonly method_1116: () => { method_1099: () => number } | undefined;

    // 780 obf: bootstrap.dw._nmf
    readonly method_1117: () => { method_1099: () => number } | undefined;

    // 780 obf: bootstrap.dw._nmh
    private readonly method_1118: () => { method_1099: () => number } | undefined;

    // 780 obf: bootstrap.dw._nmj
    readonly method_1119: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => void;

    // 780 obf: bootstrap.dw._nml
    readonly method_1121: () => number;

    // 780 obf: bootstrap.dw._nmn
    readonly method_1122: () => number;

    // 780 obf: bootstrap.dw._nmo
    readonly method_1123: () => number | undefined;

    // 780 obf: bootstrap.dw._nmp
    readonly method_1120: () => unknown;

    // 780 obf: bootstrap.dw._bue
    readonly method_1124: () => undefined;

    // 780 obf: bootstrap.dw.<init>
    constructor() {
        let var1 = false;
        let var2 = -1;
        let var3 = 1;
        let var4 = 1;
        let var5 = -1;
        let var6: { method_1099: () => number }[];
        let var7: {
            // 780 obf: bootstrap._pwl
            method_1108: () =>
                | { method_1109: () => number }
                | { method_1110: (arg0: { method_1099: unknown }[], arg1: unknown) => void }
                | { method_1111: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                | { method_1111: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                | { method_1112: (arg0: { method_1099: unknown }[], arg1: number) => void };
        };
        let var8: {
            // 780 obf: bootstrap._kcc
            method_1107: () => number;
            // 780 obf: bootstrap._kca
            field_1183: { value: number };
            // 780 obf: bootstrap._chu
            field_1184: number;
        };
        let var9: unknown;
        let var10: number;
        let var11: number;
        let var12: number;
        let var13: number;
        this.method_597 = () => {
            return var1;
        };
        this.getID = () => {
            if (!var1) {
                return undefined;
            }
            return var2;
        };
        this.method_1113 = (arg0: number) => {
            if (var8 == undefined) {
                var10 = arg0;
                var11 = var4;
                var12 = (
                    var7.method_1108() as (
                        | { method_1109: () => number }
                        | { method_1110: (arg0: { method_1099: unknown }[], arg1: unknown) => void }
                        | { method_1111: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1111: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1112: (arg0: { method_1099: unknown }[], arg1: number) => void }
                    ) & { method_1109: () => number }
                ).method_1109();
                var13 = var12 + 0.1;
            }
        };
        this.method_1114 = () => {
            if (!var1) {
                return undefined;
            }
            return var4;
        };
        this.method_1115 = () => {
            if (!var1) {
                return undefined;
            }
            return var6;
        };
        this.method_7 = (
            arg0: number,
            arg1: number,
            arg2: { method_1099: () => number }[],
            arg3: {
                // 780 obf: bootstrap._pwl
                method_1108: () =>
                    | { method_1109: () => number }
                    | { method_1110: (arg0: { method_1099: unknown }[], arg1: unknown) => void }
                    | { method_1111: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    | { method_1111: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                    | { method_1112: (arg0: { method_1099: unknown }[], arg1: number) => void };
            },
            arg4: {
                // 780 obf: bootstrap._kcc
                method_1107: () => number;
                // 780 obf: bootstrap._kca
                field_1183: { value: number };
                // 780 obf: bootstrap._chu
                field_1184: number;
            },
            arg5: unknown
        ) => {
            if (arg2 === undefined || arg3 === undefined) {
                return false;
            }
            var2 = arg0;
            var6 = arg2;
            var8 = arg4;
            var7 = arg3;
            var1 = true;
            var3 = arg1;
            var9 = arg5;
            var10 = -1;
            var11 = -1;
            var12 = -1;
            var13 = -1;
            return true;
        };
        this.method_1116 = () => {
            if (var6 !== undefined && var6.length > 0) {
                return var6[0];
            } else {
                return undefined;
            }
        };
        this.method_1117 = () => {
            if (!var1) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                if (var6[var1_2].method_1099() === AudioNodeType.field_1157) {
                    return var6[var1_2];
                }
            }
            return undefined;
        };
        this.method_1118 = () => {
            if (!var1) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                if (var6[var1_2].method_1099() === AudioNodeType.field_1161) {
                    return var6[var1_2];
                }
            }
            return undefined;
        };
        this.method_1119 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => {
            let var1 = this.method_1118();
            if (arg0 === true) {
                if (var1 === undefined) {
                    (
                        var7.method_1108() as (
                            | { method_1109: () => number }
                            | { method_1110: (arg0: { method_1099: unknown }[], arg1: unknown) => void }
                            | { method_1111: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1111: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1112: (arg0: { method_1099: unknown }[], arg1: number) => void }
                        ) & { method_1110: (arg0: { method_1099: () => number }[], arg1: unknown) => void }
                    ).method_1110(var6, this.method_1120());
                    var1 = this.method_1118();
                }
                if (var1 !== undefined) {
                    (
                        var7.method_1108() as (
                            | { method_1109: () => number }
                            | { method_1110: (arg0: { method_1099: unknown }[], arg1: unknown) => void }
                            | { method_1111: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1111: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1112: (arg0: { method_1099: unknown }[], arg1: number) => void }
                        ) & { method_1111: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    ).method_1111(var1, arg1, arg2, arg3);
                }
            } else if (var1 !== undefined) {
                (
                    var7.method_1108() as (
                        | { method_1109: () => number }
                        | { method_1110: (arg0: { method_1099: unknown }[], arg1: unknown) => void }
                        | { method_1111: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1111: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1112: (arg0: { method_1099: unknown }[], arg1: number) => void }
                    ) & { method_1111: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void }
                ).method_1111(var1, 22e3, 1, 1);
            }
        };
        this.method_1121 = () => {
            return var3;
        };
        this.method_1122 = () => {
            let var1 = this.method_1121();
            let var2 = this.method_1120();
            while (var2 != undefined) {
                var1 *= (var2 as typeof var2 & { method_1121: () => number }).method_1121();
                var2 = (var2 as typeof var2 & { method_1120: () => unknown }).method_1120();
            }
            return var1;
        };
        this.method_1123 = () => {
            let var1 = this.method_1114();
            let var2 = this.method_1120();
            while (var2 != undefined) {
                var1! *= (var2 as typeof var2 & { method_1114: () => number }).method_1114();
                var2 = (var2 as typeof var2 & { method_1120: () => unknown }).method_1120();
            }
            return var1;
        };
        this.method_1120 = () => {
            return var9;
        };
        this.method_1124 = () => {
            if (!var1) {
                return;
            }
            if (var8 !== undefined) {
                let var1_2: number;
                if (var8.method_1107() !== undefined) {
                    var1_2 = var8.method_1107();
                } else {
                    var1_2 = var8.field_1183.value;
                }
                if (var8.field_1184 !== undefined) {
                    var1_2 /= var8.field_1184;
                }
                if (var4 !== var1_2 && var10 < 0) {
                    var10 = var1_2;
                    var11 = var4;
                    var12 = (
                        var7.method_1108() as (
                            | { method_1109: () => number }
                            | { method_1110: (arg0: { method_1099: unknown }[], arg1: unknown) => void }
                            | { method_1111: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1111: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1112: (arg0: { method_1099: unknown }[], arg1: number) => void }
                        ) & { method_1109: () => number }
                    ).method_1109();
                    var13 = var12 + 0.1;
                }
            }
            if (var10 >= 0) {
                const var2 = (
                    var7.method_1108() as (
                        | { method_1109: () => number }
                        | { method_1110: (arg0: { method_1099: unknown }[], arg1: unknown) => void }
                        | { method_1111: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1111: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1112: (arg0: { method_1099: unknown }[], arg1: number) => void }
                    ) & { method_1109: () => number }
                ).method_1109();
                if (var2 > var13) {
                    var4 = var10;
                    var10 = -1;
                } else {
                    const var3 = var10 - var11;
                    const var4_2 = var13 - var12;
                    const var5_2 = var3 / var4_2;
                    var4 = var11 + var5_2 * (var2 - var12);
                    if (var4 == var10) {
                        var10 = -1;
                    }
                }
            }
            if (var4 !== var5) {
                (
                    var7.method_1108() as (
                        | { method_1109: () => number }
                        | { method_1110: (arg0: { method_1099: unknown }[], arg1: unknown) => void }
                        | { method_1111: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1111: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1112: (arg0: { method_1099: unknown }[], arg1: number) => void }
                    ) & { method_1112: (arg0: { method_1099: () => number }[], arg1: number) => void }
                ).method_1112(var6, var4);
                var5 = var4;
            }
        };
    }
}
