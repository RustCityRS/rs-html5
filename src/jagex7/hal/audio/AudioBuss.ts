import { AudioNodeType } from './AudioNodeType';

// 855 obf: bootstrap.bfy.a
// 855 obf: bootstrap.bfy
export class AudioBuss {
    // 855 obf: bootstrap.bfy._ogu
    readonly method_82: () => boolean;

    // 855 obf: bootstrap.bfy._bfd
    readonly getID: () => number | undefined;

    // 855 obf: bootstrap.bfy._ogv
    readonly method_1396: (arg0: number) => void;

    // 855 obf: bootstrap.bfy._ogx
    readonly method_1397: () => number | undefined;

    // 855 obf: bootstrap.bfy._ogz
    readonly method_1398: () => { method_1145: () => number }[] | undefined;

    // 855 obf: bootstrap.bfy._bg
    method_1: (
        arg0: number,
        arg1: number,
        arg2: { method_1145: () => number }[],
        arg3: {
            // 855 obf: bootstrap._qxc
            method_1391: () =>
                | { method_1392: () => number }
                | { method_1393: (arg0: { method_1145: unknown }[], arg1: unknown) => void }
                | { method_1394: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                | { method_1394: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                | { method_1395: (arg0: { method_1145: unknown }[], arg1: number) => void };
        },
        arg4: {
            // 855 obf: bootstrap._kok
            method_1390: () => number;
            // 855 obf: bootstrap._koi
            field_1643: { value: number };
            // 855 obf: bootstrap._chg
            field_1644: number;
        },
        arg5: unknown
    ) => boolean;

    // 855 obf: bootstrap.bfy._ohb
    readonly method_1399: () => { method_1145: () => number } | undefined;

    // 855 obf: bootstrap.bfy._ohc
    readonly method_1400: () => { method_1145: () => number } | undefined;

    // 855 obf: bootstrap.bfy._ohd
    private readonly method_1401: () => { method_1145: () => number } | undefined;

    // 855 obf: bootstrap.bfy._ohe
    readonly method_1402: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => void;

    // 855 obf: bootstrap.bfy._ohg
    readonly method_1404: () => number;

    // 855 obf: bootstrap.bfy._ohh
    readonly method_1405: () => number;

    // 855 obf: bootstrap.bfy._ohi
    readonly method_1406: () => number | undefined;

    // 855 obf: bootstrap.bfy._ohk
    readonly method_1403: () => unknown;

    // 855 obf: bootstrap.bfy._bub
    readonly method_1407: () => undefined;

    // 855 obf: bootstrap.bfy.<init>
    constructor() {
        let var1 = false;
        let var2 = -1;
        let var3 = 1;
        let var4 = 1;
        let var5 = -1;
        let var6: { method_1145: () => number }[];
        let var7: {
            // 855 obf: bootstrap._qxc
            method_1391: () =>
                | { method_1392: () => number }
                | { method_1393: (arg0: { method_1145: unknown }[], arg1: unknown) => void }
                | { method_1394: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                | { method_1394: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                | { method_1395: (arg0: { method_1145: unknown }[], arg1: number) => void };
        };
        let var8: {
            // 855 obf: bootstrap._kok
            method_1390: () => number;
            // 855 obf: bootstrap._koi
            field_1643: { value: number };
            // 855 obf: bootstrap._chg
            field_1644: number;
        };
        let var9: unknown;
        let var10: number;
        let var11: number;
        let var12: number;
        let var13: number;
        this.method_82 = () => {
            return var1;
        };
        this.getID = () => {
            if (!var1) {
                return undefined;
            }
            return var2;
        };
        this.method_1396 = (arg0: number) => {
            if (var8 == undefined) {
                var10 = arg0;
                var11 = var4;
                var12 = (
                    var7.method_1391() as (
                        | { method_1392: () => number }
                        | { method_1393: (arg0: { method_1145: unknown }[], arg1: unknown) => void }
                        | { method_1394: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1394: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1395: (arg0: { method_1145: unknown }[], arg1: number) => void }
                    ) & { method_1392: () => number }
                ).method_1392();
                var13 = var12 + 0.1;
            }
        };
        this.method_1397 = () => {
            if (!var1) {
                return undefined;
            }
            return var4;
        };
        this.method_1398 = () => {
            if (!var1) {
                return undefined;
            }
            return var6;
        };
        this.method_1 = (
            arg0: number,
            arg1: number,
            arg2: { method_1145: () => number }[],
            arg3: {
                // 855 obf: bootstrap._qxc
                method_1391: () =>
                    | { method_1392: () => number }
                    | { method_1393: (arg0: { method_1145: unknown }[], arg1: unknown) => void }
                    | { method_1394: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    | { method_1394: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                    | { method_1395: (arg0: { method_1145: unknown }[], arg1: number) => void };
            },
            arg4: {
                // 855 obf: bootstrap._kok
                method_1390: () => number;
                // 855 obf: bootstrap._koi
                field_1643: { value: number };
                // 855 obf: bootstrap._chg
                field_1644: number;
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
        this.method_1399 = () => {
            if (var6 !== undefined && var6.length > 0) {
                return var6[0];
            } else {
                return undefined;
            }
        };
        this.method_1400 = () => {
            if (!var1) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                if (var6[var1_2].method_1145() === AudioNodeType.field_605) {
                    return var6[var1_2];
                }
            }
            return undefined;
        };
        this.method_1401 = () => {
            if (!var1) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                if (var6[var1_2].method_1145() === AudioNodeType.field_609) {
                    return var6[var1_2];
                }
            }
            return undefined;
        };
        this.method_1402 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => {
            let var1 = this.method_1401();
            if (arg0 === true) {
                if (var1 === undefined) {
                    (
                        var7.method_1391() as (
                            | { method_1392: () => number }
                            | { method_1393: (arg0: { method_1145: unknown }[], arg1: unknown) => void }
                            | { method_1394: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1394: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1395: (arg0: { method_1145: unknown }[], arg1: number) => void }
                        ) & { method_1393: (arg0: { method_1145: () => number }[], arg1: unknown) => void }
                    ).method_1393(var6, this.method_1403());
                    var1 = this.method_1401();
                }
                if (var1 !== undefined) {
                    (
                        var7.method_1391() as (
                            | { method_1392: () => number }
                            | { method_1393: (arg0: { method_1145: unknown }[], arg1: unknown) => void }
                            | { method_1394: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1394: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1395: (arg0: { method_1145: unknown }[], arg1: number) => void }
                        ) & { method_1394: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    ).method_1394(var1, arg1, arg2, arg3);
                }
            } else if (var1 !== undefined) {
                (
                    var7.method_1391() as (
                        | { method_1392: () => number }
                        | { method_1393: (arg0: { method_1145: unknown }[], arg1: unknown) => void }
                        | { method_1394: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1394: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1395: (arg0: { method_1145: unknown }[], arg1: number) => void }
                    ) & { method_1394: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void }
                ).method_1394(var1, 22e3, 1, 1);
            }
        };
        this.method_1404 = () => {
            return var3;
        };
        this.method_1405 = () => {
            let var1 = this.method_1404();
            let var2 = this.method_1403();
            while (var2 != undefined) {
                var1 *= (var2 as typeof var2 & { method_1404: () => number }).method_1404();
                var2 = (var2 as typeof var2 & { method_1403: () => unknown }).method_1403();
            }
            return var1;
        };
        this.method_1406 = () => {
            let var1 = this.method_1397();
            let var2 = this.method_1403();
            while (var2 != undefined) {
                var1! *= (var2 as typeof var2 & { method_1397: () => number }).method_1397();
                var2 = (var2 as typeof var2 & { method_1403: () => unknown }).method_1403();
            }
            return var1;
        };
        this.method_1403 = () => {
            return var9;
        };
        this.method_1407 = () => {
            if (!var1) {
                return;
            }
            if (var8 !== undefined) {
                let var1_2: number;
                if (var8.method_1390() !== undefined) {
                    var1_2 = var8.method_1390();
                } else {
                    var1_2 = var8.field_1643.value;
                }
                if (var8.field_1644 !== undefined) {
                    var1_2 /= var8.field_1644;
                }
                if (var4 !== var1_2 && var10 < 0) {
                    var10 = var1_2;
                    var11 = var4;
                    var12 = (
                        var7.method_1391() as (
                            | { method_1392: () => number }
                            | { method_1393: (arg0: { method_1145: unknown }[], arg1: unknown) => void }
                            | { method_1394: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1394: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1395: (arg0: { method_1145: unknown }[], arg1: number) => void }
                        ) & { method_1392: () => number }
                    ).method_1392();
                    var13 = var12 + 0.1;
                }
            }
            if (var10 >= 0) {
                const var2 = (
                    var7.method_1391() as (
                        | { method_1392: () => number }
                        | { method_1393: (arg0: { method_1145: unknown }[], arg1: unknown) => void }
                        | { method_1394: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1394: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1395: (arg0: { method_1145: unknown }[], arg1: number) => void }
                    ) & { method_1392: () => number }
                ).method_1392();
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
                    var7.method_1391() as (
                        | { method_1392: () => number }
                        | { method_1393: (arg0: { method_1145: unknown }[], arg1: unknown) => void }
                        | { method_1394: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1394: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1395: (arg0: { method_1145: unknown }[], arg1: number) => void }
                    ) & { method_1395: (arg0: { method_1145: () => number }[], arg1: number) => void }
                ).method_1395(var6, var4);
                var5 = var4;
            }
        };
    }
}
