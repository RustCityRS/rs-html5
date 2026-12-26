import { AudioNodeType } from './AudioNodeType';

// 822 obf: bootstrap.bol.a
// 822 obf: bootstrap.bol
export class AudioBuss {
    // 822 obf: bootstrap.bol._oat
    readonly method_122: () => boolean;

    // 822 obf: bootstrap.bol._bfm
    readonly getID: () => number | undefined;

    // 822 obf: bootstrap.bol._oau
    readonly method_1340: (arg0: number) => void;

    // 822 obf: bootstrap.bol._oaw
    readonly method_1341: () => number | undefined;

    // 822 obf: bootstrap.bol._oax
    readonly method_1342: () => { method_24: () => number }[] | undefined;

    // 822 obf: bootstrap.bol._bg
    method_1: (
        arg0: number,
        arg1: number,
        arg2: { method_24: () => number }[],
        arg3: {
            // 822 obf: bootstrap._qoj
            method_1335: () =>
                | { method_1336: () => number }
                | { method_1337: (arg0: { method_24: unknown }[], arg1: unknown) => void }
                | { method_1338: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                | { method_1338: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                | { method_1339: (arg0: { method_24: unknown }[], arg1: number) => void };
        },
        arg4: {
            // 822 obf: bootstrap._kju
            method_1334: () => number;
            // 822 obf: bootstrap._kjs
            field_1333: { value: number };
            // 822 obf: bootstrap._chl
            field_1334: number;
        },
        arg5: unknown
    ) => boolean;

    // 822 obf: bootstrap.bol._oaz
    readonly method_1343: () => { method_24: () => number } | undefined;

    // 822 obf: bootstrap.bol._obd
    readonly method_1344: () => { method_24: () => number } | undefined;

    // 822 obf: bootstrap.bol._obe
    private readonly method_1345: () => { method_24: () => number } | undefined;

    // 822 obf: bootstrap.bol._obf
    readonly method_1346: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => void;

    // 822 obf: bootstrap.bol._obh
    readonly method_1348: () => number;

    // 822 obf: bootstrap.bol._obi
    readonly method_1349: () => number;

    // 822 obf: bootstrap.bol._obk
    readonly method_1350: () => number | undefined;

    // 822 obf: bootstrap.bol._obl
    readonly method_1347: () => unknown;

    // 822 obf: bootstrap.bol._bul
    readonly method_1316: () => undefined;

    // 822 obf: bootstrap.bol.<init>
    constructor() {
        let var1 = false;
        let var2 = -1;
        let var3 = 1;
        let var4 = 1;
        let var5 = -1;
        let var6: { method_24: () => number }[];
        let var7: {
            // 822 obf: bootstrap._qoj
            method_1335: () =>
                | { method_1336: () => number }
                | { method_1337: (arg0: { method_24: unknown }[], arg1: unknown) => void }
                | { method_1338: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                | { method_1338: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                | { method_1339: (arg0: { method_24: unknown }[], arg1: number) => void };
        };
        let var8: {
            // 822 obf: bootstrap._kju
            method_1334: () => number;
            // 822 obf: bootstrap._kjs
            field_1333: { value: number };
            // 822 obf: bootstrap._chl
            field_1334: number;
        };
        let var9: unknown;
        let var10: number;
        let var11: number;
        let var12: number;
        let var13: number;
        this.method_122 = () => {
            return var1;
        };
        this.getID = () => {
            if (!var1) {
                return undefined;
            }
            return var2;
        };
        this.method_1340 = (arg0: number) => {
            if (var8 == undefined) {
                var10 = arg0;
                var11 = var4;
                var12 = (
                    var7.method_1335() as (
                        | { method_1336: () => number }
                        | { method_1337: (arg0: { method_24: unknown }[], arg1: unknown) => void }
                        | { method_1338: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1338: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1339: (arg0: { method_24: unknown }[], arg1: number) => void }
                    ) & { method_1336: () => number }
                ).method_1336();
                var13 = var12 + 0.1;
            }
        };
        this.method_1341 = () => {
            if (!var1) {
                return undefined;
            }
            return var4;
        };
        this.method_1342 = () => {
            if (!var1) {
                return undefined;
            }
            return var6;
        };
        this.method_1 = (
            arg0: number,
            arg1: number,
            arg2: { method_24: () => number }[],
            arg3: {
                // 822 obf: bootstrap._qoj
                method_1335: () =>
                    | { method_1336: () => number }
                    | { method_1337: (arg0: { method_24: unknown }[], arg1: unknown) => void }
                    | { method_1338: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    | { method_1338: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                    | { method_1339: (arg0: { method_24: unknown }[], arg1: number) => void };
            },
            arg4: {
                // 822 obf: bootstrap._kju
                method_1334: () => number;
                // 822 obf: bootstrap._kjs
                field_1333: { value: number };
                // 822 obf: bootstrap._chl
                field_1334: number;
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
        this.method_1343 = () => {
            if (var6 !== undefined && var6.length > 0) {
                return var6[0];
            } else {
                return undefined;
            }
        };
        this.method_1344 = () => {
            if (!var1) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                if (var6[var1_2].method_24() === AudioNodeType.field_1317) {
                    return var6[var1_2];
                }
            }
            return undefined;
        };
        this.method_1345 = () => {
            if (!var1) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                if (var6[var1_2].method_24() === AudioNodeType.field_1321) {
                    return var6[var1_2];
                }
            }
            return undefined;
        };
        this.method_1346 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => {
            let var1 = this.method_1345();
            if (arg0 === true) {
                if (var1 === undefined) {
                    (
                        var7.method_1335() as (
                            | { method_1336: () => number }
                            | { method_1337: (arg0: { method_24: unknown }[], arg1: unknown) => void }
                            | { method_1338: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1338: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1339: (arg0: { method_24: unknown }[], arg1: number) => void }
                        ) & { method_1337: (arg0: { method_24: () => number }[], arg1: unknown) => void }
                    ).method_1337(var6, this.method_1347());
                    var1 = this.method_1345();
                }
                if (var1 !== undefined) {
                    (
                        var7.method_1335() as (
                            | { method_1336: () => number }
                            | { method_1337: (arg0: { method_24: unknown }[], arg1: unknown) => void }
                            | { method_1338: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1338: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1339: (arg0: { method_24: unknown }[], arg1: number) => void }
                        ) & { method_1338: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    ).method_1338(var1, arg1, arg2, arg3);
                }
            } else if (var1 !== undefined) {
                (
                    var7.method_1335() as (
                        | { method_1336: () => number }
                        | { method_1337: (arg0: { method_24: unknown }[], arg1: unknown) => void }
                        | { method_1338: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1338: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1339: (arg0: { method_24: unknown }[], arg1: number) => void }
                    ) & { method_1338: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void }
                ).method_1338(var1, 22e3, 1, 1);
            }
        };
        this.method_1348 = () => {
            return var3;
        };
        this.method_1349 = () => {
            let var1 = this.method_1348();
            let var2 = this.method_1347();
            while (var2 != undefined) {
                var1 *= (var2 as typeof var2 & { method_1348: () => number }).method_1348();
                var2 = (var2 as typeof var2 & { method_1347: () => unknown }).method_1347();
            }
            return var1;
        };
        this.method_1350 = () => {
            let var1 = this.method_1341();
            let var2 = this.method_1347();
            while (var2 != undefined) {
                var1! *= (var2 as typeof var2 & { method_1341: () => number }).method_1341();
                var2 = (var2 as typeof var2 & { method_1347: () => unknown }).method_1347();
            }
            return var1;
        };
        this.method_1347 = () => {
            return var9;
        };
        this.method_1316 = () => {
            if (!var1) {
                return;
            }
            if (var8 !== undefined) {
                let var1_2: number;
                if (var8.method_1334() !== undefined) {
                    var1_2 = var8.method_1334();
                } else {
                    var1_2 = var8.field_1333.value;
                }
                if (var8.field_1334 !== undefined) {
                    var1_2 /= var8.field_1334;
                }
                if (var4 !== var1_2 && var10 < 0) {
                    var10 = var1_2;
                    var11 = var4;
                    var12 = (
                        var7.method_1335() as (
                            | { method_1336: () => number }
                            | { method_1337: (arg0: { method_24: unknown }[], arg1: unknown) => void }
                            | { method_1338: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1338: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1339: (arg0: { method_24: unknown }[], arg1: number) => void }
                        ) & { method_1336: () => number }
                    ).method_1336();
                    var13 = var12 + 0.1;
                }
            }
            if (var10 >= 0) {
                const var2 = (
                    var7.method_1335() as (
                        | { method_1336: () => number }
                        | { method_1337: (arg0: { method_24: unknown }[], arg1: unknown) => void }
                        | { method_1338: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1338: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1339: (arg0: { method_24: unknown }[], arg1: number) => void }
                    ) & { method_1336: () => number }
                ).method_1336();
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
                    var7.method_1335() as (
                        | { method_1336: () => number }
                        | { method_1337: (arg0: { method_24: unknown }[], arg1: unknown) => void }
                        | { method_1338: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1338: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1339: (arg0: { method_24: unknown }[], arg1: number) => void }
                    ) & { method_1339: (arg0: { method_24: () => number }[], arg1: number) => void }
                ).method_1339(var6, var4);
                var5 = var4;
            }
        };
    }
}
