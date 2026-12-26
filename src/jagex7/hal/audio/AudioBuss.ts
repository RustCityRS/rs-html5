import { AudioNodeType } from './AudioNodeType';

// 783 obf: bootstrap.bns.a
// 783 obf: bootstrap.bns
export class AudioBuss {
    // 783 obf: bootstrap.bns._nlp
    readonly method_45: () => boolean;

    // 783 obf: bootstrap.bns._bev
    readonly getID: () => number | undefined;

    // 783 obf: bootstrap.bns._nlr
    readonly method_729: (arg0: number) => void;

    // 783 obf: bootstrap.bns._nls
    readonly method_730: () => number | undefined;

    // 783 obf: bootstrap.bns._nlt
    readonly method_731: () => { method_199: () => number }[] | undefined;

    // 783 obf: bootstrap.bns._bg
    method_1: (
        arg0: number,
        arg1: number,
        arg2: { method_199: () => number }[],
        arg3: {
            // 783 obf: bootstrap._pwf
            method_724: () =>
                | { method_725: () => number }
                | { method_726: (arg0: { method_199: unknown }[], arg1: unknown) => void }
                | { method_727: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                | { method_727: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                | { method_728: (arg0: { method_199: unknown }[], arg1: number) => void };
        },
        arg4: {
            // 783 obf: bootstrap._kci
            method_723: () => number;
            // 783 obf: bootstrap._kcg
            field_933: { value: number };
            // 783 obf: bootstrap._chl
            field_934: number;
        },
        arg5: unknown
    ) => boolean;

    // 783 obf: bootstrap.bns._nlv
    readonly method_732: () => { method_199: () => number } | undefined;

    // 783 obf: bootstrap.bns._nlw
    readonly method_733: () => { method_199: () => number } | undefined;

    // 783 obf: bootstrap.bns._nly
    private readonly method_734: () => { method_199: () => number } | undefined;

    // 783 obf: bootstrap.bns._nlz
    readonly method_735: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => void;

    // 783 obf: bootstrap.bns._nma
    readonly method_737: () => number;

    // 783 obf: bootstrap.bns._nmc
    readonly method_738: () => number;

    // 783 obf: bootstrap.bns._nmd
    readonly method_739: () => number | undefined;

    // 783 obf: bootstrap.bns._nme
    readonly method_736: () => unknown;

    // 783 obf: bootstrap.bns._bty
    readonly method_740: () => undefined;

    // 783 obf: bootstrap.bns.<init>
    constructor() {
        let var1 = false;
        let var2 = -1;
        let var3 = 1;
        let var4 = 1;
        let var5 = -1;
        let var6: { method_199: () => number }[];
        let var7: {
            // 783 obf: bootstrap._pwf
            method_724: () =>
                | { method_725: () => number }
                | { method_726: (arg0: { method_199: unknown }[], arg1: unknown) => void }
                | { method_727: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                | { method_727: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                | { method_728: (arg0: { method_199: unknown }[], arg1: number) => void };
        };
        let var8: {
            // 783 obf: bootstrap._kci
            method_723: () => number;
            // 783 obf: bootstrap._kcg
            field_933: { value: number };
            // 783 obf: bootstrap._chl
            field_934: number;
        };
        let var9: unknown;
        let var10: number;
        let var11: number;
        let var12: number;
        let var13: number;
        this.method_45 = () => {
            return var1;
        };
        this.getID = () => {
            if (!var1) {
                return undefined;
            }
            return var2;
        };
        this.method_729 = (arg0: number) => {
            if (var8 == undefined) {
                var10 = arg0;
                var11 = var4;
                var12 = (
                    var7.method_724() as (
                        | { method_725: () => number }
                        | { method_726: (arg0: { method_199: unknown }[], arg1: unknown) => void }
                        | { method_727: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_727: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_728: (arg0: { method_199: unknown }[], arg1: number) => void }
                    ) & { method_725: () => number }
                ).method_725();
                var13 = var12 + 0.1;
            }
        };
        this.method_730 = () => {
            if (!var1) {
                return undefined;
            }
            return var4;
        };
        this.method_731 = () => {
            if (!var1) {
                return undefined;
            }
            return var6;
        };
        this.method_1 = (
            arg0: number,
            arg1: number,
            arg2: { method_199: () => number }[],
            arg3: {
                // 783 obf: bootstrap._pwf
                method_724: () =>
                    | { method_725: () => number }
                    | { method_726: (arg0: { method_199: unknown }[], arg1: unknown) => void }
                    | { method_727: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    | { method_727: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                    | { method_728: (arg0: { method_199: unknown }[], arg1: number) => void };
            },
            arg4: {
                // 783 obf: bootstrap._kci
                method_723: () => number;
                // 783 obf: bootstrap._kcg
                field_933: { value: number };
                // 783 obf: bootstrap._chl
                field_934: number;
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
        this.method_732 = () => {
            if (var6 !== undefined && var6.length > 0) {
                return var6[0];
            } else {
                return undefined;
            }
        };
        this.method_733 = () => {
            if (!var1) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                if (var6[var1_2].method_199() === AudioNodeType.field_922) {
                    return var6[var1_2];
                }
            }
            return undefined;
        };
        this.method_734 = () => {
            if (!var1) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                if (var6[var1_2].method_199() === AudioNodeType.field_926) {
                    return var6[var1_2];
                }
            }
            return undefined;
        };
        this.method_735 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => {
            let var1 = this.method_734();
            if (arg0 === true) {
                if (var1 === undefined) {
                    (
                        var7.method_724() as (
                            | { method_725: () => number }
                            | { method_726: (arg0: { method_199: unknown }[], arg1: unknown) => void }
                            | { method_727: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_727: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_728: (arg0: { method_199: unknown }[], arg1: number) => void }
                        ) & { method_726: (arg0: { method_199: () => number }[], arg1: unknown) => void }
                    ).method_726(var6, this.method_736());
                    var1 = this.method_734();
                }
                if (var1 !== undefined) {
                    (
                        var7.method_724() as (
                            | { method_725: () => number }
                            | { method_726: (arg0: { method_199: unknown }[], arg1: unknown) => void }
                            | { method_727: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_727: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_728: (arg0: { method_199: unknown }[], arg1: number) => void }
                        ) & { method_727: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    ).method_727(var1, arg1, arg2, arg3);
                }
            } else if (var1 !== undefined) {
                (
                    var7.method_724() as (
                        | { method_725: () => number }
                        | { method_726: (arg0: { method_199: unknown }[], arg1: unknown) => void }
                        | { method_727: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_727: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_728: (arg0: { method_199: unknown }[], arg1: number) => void }
                    ) & { method_727: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void }
                ).method_727(var1, 22e3, 1, 1);
            }
        };
        this.method_737 = () => {
            return var3;
        };
        this.method_738 = () => {
            let var1 = this.method_737();
            let var2 = this.method_736();
            while (var2 != undefined) {
                var1 *= (var2 as typeof var2 & { method_737: () => number }).method_737();
                var2 = (var2 as typeof var2 & { method_736: () => unknown }).method_736();
            }
            return var1;
        };
        this.method_739 = () => {
            let var1 = this.method_730();
            let var2 = this.method_736();
            while (var2 != undefined) {
                var1! *= (var2 as typeof var2 & { method_730: () => number }).method_730();
                var2 = (var2 as typeof var2 & { method_736: () => unknown }).method_736();
            }
            return var1;
        };
        this.method_736 = () => {
            return var9;
        };
        this.method_740 = () => {
            if (!var1) {
                return;
            }
            if (var8 !== undefined) {
                let var1_2: number;
                if (var8.method_723() !== undefined) {
                    var1_2 = var8.method_723();
                } else {
                    var1_2 = var8.field_933.value;
                }
                if (var8.field_934 !== undefined) {
                    var1_2 /= var8.field_934;
                }
                if (var4 !== var1_2 && var10 < 0) {
                    var10 = var1_2;
                    var11 = var4;
                    var12 = (
                        var7.method_724() as (
                            | { method_725: () => number }
                            | { method_726: (arg0: { method_199: unknown }[], arg1: unknown) => void }
                            | { method_727: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_727: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_728: (arg0: { method_199: unknown }[], arg1: number) => void }
                        ) & { method_725: () => number }
                    ).method_725();
                    var13 = var12 + 0.1;
                }
            }
            if (var10 >= 0) {
                const var2 = (
                    var7.method_724() as (
                        | { method_725: () => number }
                        | { method_726: (arg0: { method_199: unknown }[], arg1: unknown) => void }
                        | { method_727: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_727: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_728: (arg0: { method_199: unknown }[], arg1: number) => void }
                    ) & { method_725: () => number }
                ).method_725();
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
                    var7.method_724() as (
                        | { method_725: () => number }
                        | { method_726: (arg0: { method_199: unknown }[], arg1: unknown) => void }
                        | { method_727: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_727: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_728: (arg0: { method_199: unknown }[], arg1: number) => void }
                    ) & { method_728: (arg0: { method_199: () => number }[], arg1: number) => void }
                ).method_728(var6, var4);
                var5 = var4;
            }
        };
    }
}
