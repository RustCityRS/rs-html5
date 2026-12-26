import { AudioNodeType } from './AudioNodeType';

// 831 obf: bootstrap.bxk.a
// 831 obf: bootstrap.bxk
export class AudioBuss {
    // 831 obf: bootstrap.bxk._ogr
    readonly method_174: () => boolean;

    // 831 obf: bootstrap.bxk._bgb
    readonly getID: () => number | undefined;

    // 831 obf: bootstrap.bxk._ogs
    readonly method_1166: (arg0: number) => void;

    // 831 obf: bootstrap.bxk._ogt
    readonly method_1167: () => number | undefined;

    // 831 obf: bootstrap.bxk._ogu
    readonly method_1168: () => { method_1163: () => number }[] | undefined;

    // 831 obf: bootstrap.bxk._bg
    method_21: (
        arg0: number,
        arg1: number,
        arg2: { method_1163: () => number }[],
        arg3: {
            // 831 obf: bootstrap._qwa
            method_1160: () =>
                | { method_1161: () => number }
                | { method_1162: (arg0: { method_1163: unknown }[], arg1: unknown) => void }
                | { method_1164: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                | { method_1164: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                | { method_1165: (arg0: { method_1163: unknown }[], arg1: number) => void };
        },
        arg4: {
            // 831 obf: bootstrap._kqe
            method_1159: () => number;
            // 831 obf: bootstrap._kqc
            field_1570: { value: number };
            // 831 obf: bootstrap._cil
            field_1571: number;
        },
        arg5: unknown
    ) => boolean;

    // 831 obf: bootstrap.bxk._ogw
    readonly method_1169: () => { method_1163: () => number } | undefined;

    // 831 obf: bootstrap.bxk._ogx
    readonly method_1170: () => { method_1163: () => number } | undefined;

    // 831 obf: bootstrap.bxk._ogy
    private readonly method_1171: () => { method_1163: () => number } | undefined;

    // 831 obf: bootstrap.bxk._ogz
    readonly method_1172: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => void;

    // 831 obf: bootstrap.bxk._oha
    readonly method_1174: () => number;

    // 831 obf: bootstrap.bxk._ohb
    readonly method_1175: () => number;

    // 831 obf: bootstrap.bxk._ohc
    readonly method_1176: () => number | undefined;

    // 831 obf: bootstrap.bxk._ohe
    readonly method_1173: () => unknown;

    // 831 obf: bootstrap.bxk._bvb
    readonly method_1177: () => undefined;

    // 831 obf: bootstrap.bxk.<init>
    constructor() {
        let var1 = false;
        let var2 = -1;
        let var3 = 1;
        let var4 = 1;
        let var5 = -1;
        let var6: { method_1163: () => number }[];
        let var7: {
            // 831 obf: bootstrap._qwa
            method_1160: () =>
                | { method_1161: () => number }
                | { method_1162: (arg0: { method_1163: unknown }[], arg1: unknown) => void }
                | { method_1164: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                | { method_1164: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                | { method_1165: (arg0: { method_1163: unknown }[], arg1: number) => void };
        };
        let var8: {
            // 831 obf: bootstrap._kqe
            method_1159: () => number;
            // 831 obf: bootstrap._kqc
            field_1570: { value: number };
            // 831 obf: bootstrap._cil
            field_1571: number;
        };
        let var9: unknown;
        let var10: number;
        let var11: number;
        let var12: number;
        let var13: number;
        this.method_174 = () => {
            return var1;
        };
        this.getID = () => {
            if (!var1) {
                return undefined;
            }
            return var2;
        };
        this.method_1166 = (arg0: number) => {
            if (var8 == undefined) {
                var10 = arg0;
                var11 = var4;
                var12 = (
                    var7.method_1160() as (
                        | { method_1161: () => number }
                        | { method_1162: (arg0: { method_1163: unknown }[], arg1: unknown) => void }
                        | { method_1164: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1164: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1165: (arg0: { method_1163: unknown }[], arg1: number) => void }
                    ) & { method_1161: () => number }
                ).method_1161();
                var13 = var12 + 0.1;
            }
        };
        this.method_1167 = () => {
            if (!var1) {
                return undefined;
            }
            return var4;
        };
        this.method_1168 = () => {
            if (!var1) {
                return undefined;
            }
            return var6;
        };
        this.method_21 = (
            arg0: number,
            arg1: number,
            arg2: { method_1163: () => number }[],
            arg3: {
                // 831 obf: bootstrap._qwa
                method_1160: () =>
                    | { method_1161: () => number }
                    | { method_1162: (arg0: { method_1163: unknown }[], arg1: unknown) => void }
                    | { method_1164: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    | { method_1164: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                    | { method_1165: (arg0: { method_1163: unknown }[], arg1: number) => void };
            },
            arg4: {
                // 831 obf: bootstrap._kqe
                method_1159: () => number;
                // 831 obf: bootstrap._kqc
                field_1570: { value: number };
                // 831 obf: bootstrap._cil
                field_1571: number;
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
        this.method_1169 = () => {
            if (var6 !== undefined && var6.length > 0) {
                return var6[0];
            } else {
                return undefined;
            }
        };
        this.method_1170 = () => {
            if (!var1) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                if (var6[var1_2].method_1163() === AudioNodeType.field_1559) {
                    return var6[var1_2];
                }
            }
            return undefined;
        };
        this.method_1171 = () => {
            if (!var1) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                if (var6[var1_2].method_1163() === AudioNodeType.field_1563) {
                    return var6[var1_2];
                }
            }
            return undefined;
        };
        this.method_1172 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => {
            let var1 = this.method_1171();
            if (arg0 === true) {
                if (var1 === undefined) {
                    (
                        var7.method_1160() as (
                            | { method_1161: () => number }
                            | { method_1162: (arg0: { method_1163: unknown }[], arg1: unknown) => void }
                            | { method_1164: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1164: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1165: (arg0: { method_1163: unknown }[], arg1: number) => void }
                        ) & { method_1162: (arg0: { method_1163: () => number }[], arg1: unknown) => void }
                    ).method_1162(var6, this.method_1173());
                    var1 = this.method_1171();
                }
                if (var1 !== undefined) {
                    (
                        var7.method_1160() as (
                            | { method_1161: () => number }
                            | { method_1162: (arg0: { method_1163: unknown }[], arg1: unknown) => void }
                            | { method_1164: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1164: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1165: (arg0: { method_1163: unknown }[], arg1: number) => void }
                        ) & { method_1164: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    ).method_1164(var1, arg1, arg2, arg3);
                }
            } else if (var1 !== undefined) {
                (
                    var7.method_1160() as (
                        | { method_1161: () => number }
                        | { method_1162: (arg0: { method_1163: unknown }[], arg1: unknown) => void }
                        | { method_1164: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1164: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1165: (arg0: { method_1163: unknown }[], arg1: number) => void }
                    ) & { method_1164: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void }
                ).method_1164(var1, 22e3, 1, 1);
            }
        };
        this.method_1174 = () => {
            return var3;
        };
        this.method_1175 = () => {
            let var1 = this.method_1174();
            let var2 = this.method_1173();
            while (var2 != undefined) {
                var1 *= (var2 as typeof var2 & { method_1174: () => number }).method_1174();
                var2 = (var2 as typeof var2 & { method_1173: () => unknown }).method_1173();
            }
            return var1;
        };
        this.method_1176 = () => {
            let var1 = this.method_1167();
            let var2 = this.method_1173();
            while (var2 != undefined) {
                var1! *= (var2 as typeof var2 & { method_1167: () => number }).method_1167();
                var2 = (var2 as typeof var2 & { method_1173: () => unknown }).method_1173();
            }
            return var1;
        };
        this.method_1173 = () => {
            return var9;
        };
        this.method_1177 = () => {
            if (!var1) {
                return;
            }
            if (var8 !== undefined) {
                let var1_2: number;
                if (var8.method_1159() !== undefined) {
                    var1_2 = var8.method_1159();
                } else {
                    var1_2 = var8.field_1570.value;
                }
                if (var8.field_1571 !== undefined) {
                    var1_2 /= var8.field_1571;
                }
                if (var4 !== var1_2 && var10 < 0) {
                    var10 = var1_2;
                    var11 = var4;
                    var12 = (
                        var7.method_1160() as (
                            | { method_1161: () => number }
                            | { method_1162: (arg0: { method_1163: unknown }[], arg1: unknown) => void }
                            | { method_1164: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1164: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1165: (arg0: { method_1163: unknown }[], arg1: number) => void }
                        ) & { method_1161: () => number }
                    ).method_1161();
                    var13 = var12 + 0.1;
                }
            }
            if (var10 >= 0) {
                const var2 = (
                    var7.method_1160() as (
                        | { method_1161: () => number }
                        | { method_1162: (arg0: { method_1163: unknown }[], arg1: unknown) => void }
                        | { method_1164: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1164: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1165: (arg0: { method_1163: unknown }[], arg1: number) => void }
                    ) & { method_1161: () => number }
                ).method_1161();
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
                    var7.method_1160() as (
                        | { method_1161: () => number }
                        | { method_1162: (arg0: { method_1163: unknown }[], arg1: unknown) => void }
                        | { method_1164: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1164: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1165: (arg0: { method_1163: unknown }[], arg1: number) => void }
                    ) & { method_1165: (arg0: { method_1163: () => number }[], arg1: number) => void }
                ).method_1165(var6, var4);
                var5 = var4;
            }
        };
    }
}
