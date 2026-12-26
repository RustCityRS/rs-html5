import { AudioNodeType } from './AudioNodeType';

// 854 obf: bootstrap.bj.a
// 854 obf: bootstrap.bj
export class AudioBuss {
    // 854 obf: bootstrap.bj._ogc
    readonly method_293: () => boolean;

    // 854 obf: bootstrap.bj._bfe
    readonly getID: () => number | undefined;

    // 854 obf: bootstrap.bj._ogd
    readonly method_1377: (arg0: number) => void;

    // 854 obf: bootstrap.bj._oge
    readonly method_1378: () => number | undefined;

    // 854 obf: bootstrap.bj._ogg
    readonly method_1379: () => { method_353: () => number }[] | undefined;

    // 854 obf: bootstrap.bj._bg
    method_1: (
        arg0: number,
        arg1: number,
        arg2: { method_353: () => number }[],
        arg3: {
            // 854 obf: bootstrap._qxf
            method_1373: () =>
                | { method_1080: () => number }
                | { method_1374: (arg0: { method_353: unknown }[], arg1: unknown) => void }
                | { method_1375: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                | { method_1375: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                | { method_1376: (arg0: { method_353: unknown }[], arg1: number) => void };
        },
        arg4: {
            // 854 obf: bootstrap._knx
            method_1372: () => number;
            // 854 obf: bootstrap._knv
            field_1445: { value: number };
            // 854 obf: bootstrap._chw
            field_1446: number;
        },
        arg5: unknown
    ) => boolean;

    // 854 obf: bootstrap.bj._ogi
    readonly method_1380: () => { method_353: () => number } | undefined;

    // 854 obf: bootstrap.bj._ogj
    readonly method_1381: () => { method_353: () => number } | undefined;

    // 854 obf: bootstrap.bj._ogk
    private readonly method_1382: () => { method_353: () => number } | undefined;

    // 854 obf: bootstrap.bj._ogl
    readonly method_1383: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => void;

    // 854 obf: bootstrap.bj._ogm
    readonly method_1385: () => number;

    // 854 obf: bootstrap.bj._ogo
    readonly method_1084: () => number;

    // 854 obf: bootstrap.bj._ogq
    readonly method_1386: () => number | undefined;

    // 854 obf: bootstrap.bj._ogs
    readonly method_1384: () => unknown;

    // 854 obf: bootstrap.bj._bur
    readonly method_1047: () => undefined;

    // 854 obf: bootstrap.bj.<init>
    constructor() {
        let var1 = false;
        let var2 = -1;
        let var3 = 1;
        let var4 = 1;
        let var5 = -1;
        let var6: { method_353: () => number }[];
        let var7: {
            // 854 obf: bootstrap._qxf
            method_1373: () =>
                | { method_1080: () => number }
                | { method_1374: (arg0: { method_353: unknown }[], arg1: unknown) => void }
                | { method_1375: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                | { method_1375: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                | { method_1376: (arg0: { method_353: unknown }[], arg1: number) => void };
        };
        let var8: {
            // 854 obf: bootstrap._knx
            method_1372: () => number;
            // 854 obf: bootstrap._knv
            field_1445: { value: number };
            // 854 obf: bootstrap._chw
            field_1446: number;
        };
        let var9: unknown;
        let var10: number;
        let var11: number;
        let var12: number;
        let var13: number;
        this.method_293 = () => {
            return var1;
        };
        this.getID = () => {
            if (!var1) {
                return undefined;
            }
            return var2;
        };
        this.method_1377 = (arg0: number) => {
            if (var8 == undefined) {
                var10 = arg0;
                var11 = var4;
                var12 = (
                    var7.method_1373() as (
                        | { method_1080: () => number }
                        | { method_1374: (arg0: { method_353: unknown }[], arg1: unknown) => void }
                        | { method_1375: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1375: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1376: (arg0: { method_353: unknown }[], arg1: number) => void }
                    ) & { method_1080: () => number }
                ).method_1080();
                var13 = var12 + 0.1;
            }
        };
        this.method_1378 = () => {
            if (!var1) {
                return undefined;
            }
            return var4;
        };
        this.method_1379 = () => {
            if (!var1) {
                return undefined;
            }
            return var6;
        };
        this.method_1 = (
            arg0: number,
            arg1: number,
            arg2: { method_353: () => number }[],
            arg3: {
                // 854 obf: bootstrap._qxf
                method_1373: () =>
                    | { method_1080: () => number }
                    | { method_1374: (arg0: { method_353: unknown }[], arg1: unknown) => void }
                    | { method_1375: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    | { method_1375: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                    | { method_1376: (arg0: { method_353: unknown }[], arg1: number) => void };
            },
            arg4: {
                // 854 obf: bootstrap._knx
                method_1372: () => number;
                // 854 obf: bootstrap._knv
                field_1445: { value: number };
                // 854 obf: bootstrap._chw
                field_1446: number;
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
        this.method_1380 = () => {
            if (var6 !== undefined && var6.length > 0) {
                return var6[0];
            } else {
                return undefined;
            }
        };
        this.method_1381 = () => {
            if (!var1) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                if (var6[var1_2].method_353() === AudioNodeType.field_447) {
                    return var6[var1_2];
                }
            }
            return undefined;
        };
        this.method_1382 = () => {
            if (!var1) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                if (var6[var1_2].method_353() === AudioNodeType.field_451) {
                    return var6[var1_2];
                }
            }
            return undefined;
        };
        this.method_1383 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => {
            let var1 = this.method_1382();
            if (arg0 === true) {
                if (var1 === undefined) {
                    (
                        var7.method_1373() as (
                            | { method_1080: () => number }
                            | { method_1374: (arg0: { method_353: unknown }[], arg1: unknown) => void }
                            | { method_1375: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1375: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1376: (arg0: { method_353: unknown }[], arg1: number) => void }
                        ) & { method_1374: (arg0: { method_353: () => number }[], arg1: unknown) => void }
                    ).method_1374(var6, this.method_1384());
                    var1 = this.method_1382();
                }
                if (var1 !== undefined) {
                    (
                        var7.method_1373() as (
                            | { method_1080: () => number }
                            | { method_1374: (arg0: { method_353: unknown }[], arg1: unknown) => void }
                            | { method_1375: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1375: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1376: (arg0: { method_353: unknown }[], arg1: number) => void }
                        ) & { method_1375: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    ).method_1375(var1, arg1, arg2, arg3);
                }
            } else if (var1 !== undefined) {
                (
                    var7.method_1373() as (
                        | { method_1080: () => number }
                        | { method_1374: (arg0: { method_353: unknown }[], arg1: unknown) => void }
                        | { method_1375: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1375: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1376: (arg0: { method_353: unknown }[], arg1: number) => void }
                    ) & { method_1375: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void }
                ).method_1375(var1, 22e3, 1, 1);
            }
        };
        this.method_1385 = () => {
            return var3;
        };
        this.method_1084 = () => {
            let var1 = this.method_1385();
            let var2 = this.method_1384();
            while (var2 != undefined) {
                var1 *= (var2 as typeof var2 & { method_1385: () => number }).method_1385();
                var2 = (var2 as typeof var2 & { method_1384: () => unknown }).method_1384();
            }
            return var1;
        };
        this.method_1386 = () => {
            let var1 = this.method_1378();
            let var2 = this.method_1384();
            while (var2 != undefined) {
                var1! *= (var2 as typeof var2 & { method_1378: () => number }).method_1378();
                var2 = (var2 as typeof var2 & { method_1384: () => unknown }).method_1384();
            }
            return var1;
        };
        this.method_1384 = () => {
            return var9;
        };
        this.method_1047 = () => {
            if (!var1) {
                return;
            }
            if (var8 !== undefined) {
                let var1_2: number;
                if (var8.method_1372() !== undefined) {
                    var1_2 = var8.method_1372();
                } else {
                    var1_2 = var8.field_1445.value;
                }
                if (var8.field_1446 !== undefined) {
                    var1_2 /= var8.field_1446;
                }
                if (var4 !== var1_2 && var10 < 0) {
                    var10 = var1_2;
                    var11 = var4;
                    var12 = (
                        var7.method_1373() as (
                            | { method_1080: () => number }
                            | { method_1374: (arg0: { method_353: unknown }[], arg1: unknown) => void }
                            | { method_1375: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1375: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1376: (arg0: { method_353: unknown }[], arg1: number) => void }
                        ) & { method_1080: () => number }
                    ).method_1080();
                    var13 = var12 + 0.1;
                }
            }
            if (var10 >= 0) {
                const var2 = (
                    var7.method_1373() as (
                        | { method_1080: () => number }
                        | { method_1374: (arg0: { method_353: unknown }[], arg1: unknown) => void }
                        | { method_1375: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1375: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1376: (arg0: { method_353: unknown }[], arg1: number) => void }
                    ) & { method_1080: () => number }
                ).method_1080();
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
                    var7.method_1373() as (
                        | { method_1080: () => number }
                        | { method_1374: (arg0: { method_353: unknown }[], arg1: unknown) => void }
                        | { method_1375: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1375: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1376: (arg0: { method_353: unknown }[], arg1: number) => void }
                    ) & { method_1376: (arg0: { method_353: () => number }[], arg1: number) => void }
                ).method_1376(var6, var4);
                var5 = var4;
            }
        };
    }
}
