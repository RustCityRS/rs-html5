import { AudioNodeType } from './AudioNodeType';

// 858 obf: bootstrap.bjf.a
// 858 obf: bootstrap.bjf
export class AudioBuss {
    // 858 obf: bootstrap.bjf._ofv
    readonly hasResourceAllocator: () => boolean;

    // 858 obf: bootstrap.bjf._bfv
    readonly getID: () => number | undefined;

    // 858 obf: bootstrap.bjf._ofx
    readonly method_716: (arg0: number) => void;

    // 858 obf: bootstrap.bjf._ofy
    readonly method_717: () => number | undefined;

    // 858 obf: bootstrap.bjf._ofz
    readonly method_718: () => { method_33: () => number }[] | undefined;

    // 858 obf: bootstrap.bjf._bf
    method_7: (
        arg0: number,
        arg1: number,
        arg2: { method_33: () => number }[],
        arg3: {
            // 858 obf: bootstrap._qwc
            method_711: () =>
                | { method_712: () => number }
                | { method_713: (arg0: { method_33: unknown }[], arg1: unknown) => void }
                | { method_714: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                | { method_714: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                | { method_715: (arg0: { method_33: unknown }[], arg1: number) => void };
        },
        arg4: {
            // 858 obf: bootstrap._kog
            method_710: () => number;
            // 858 obf: bootstrap._koe
            field_800: { value: number };
            // 858 obf: bootstrap._cit
            field_801: number;
        },
        arg5: unknown
    ) => boolean;

    // 858 obf: bootstrap.bjf._ogb
    readonly method_719: () => { method_33: () => number } | undefined;

    // 858 obf: bootstrap.bjf._ogd
    readonly method_720: () => { method_33: () => number } | undefined;

    // 858 obf: bootstrap.bjf._ogf
    private readonly method_721: () => { method_33: () => number } | undefined;

    // 858 obf: bootstrap.bjf._ogh
    readonly method_722: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => void;

    // 858 obf: bootstrap.bjf._ogi
    readonly method_724: () => number;

    // 858 obf: bootstrap.bjf._ogk
    readonly method_725: () => number;

    // 858 obf: bootstrap.bjf._ogm
    readonly method_726: () => number | undefined;

    // 858 obf: bootstrap.bjf._ogo
    readonly method_723: () => unknown;

    // 858 obf: bootstrap.bjf._bvf
    readonly updateData: () => undefined;

    // 858 obf: bootstrap.bjf.<init>
    constructor() {
        let var1 = false;
        let var2 = -1;
        let var3 = 1;
        let var4 = 1;
        let var5 = -1;
        let var6: { method_33: () => number }[];
        let var7: {
            // 858 obf: bootstrap._qwc
            method_711: () =>
                | { method_712: () => number }
                | { method_713: (arg0: { method_33: unknown }[], arg1: unknown) => void }
                | { method_714: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                | { method_714: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                | { method_715: (arg0: { method_33: unknown }[], arg1: number) => void };
        };
        let var8: {
            // 858 obf: bootstrap._kog
            method_710: () => number;
            // 858 obf: bootstrap._koe
            field_800: { value: number };
            // 858 obf: bootstrap._cit
            field_801: number;
        };
        let var9: unknown;
        let var10: number;
        let var11: number;
        let var12: number;
        let var13: number;
        this.hasResourceAllocator = () => {
            return var1;
        };
        this.getID = () => {
            if (!var1) {
                return undefined;
            }
            return var2;
        };
        this.method_716 = (arg0: number) => {
            if (var8 == undefined) {
                var10 = arg0;
                var11 = var4;
                var12 = (
                    var7.method_711() as (
                        | { method_712: () => number }
                        | { method_713: (arg0: { method_33: unknown }[], arg1: unknown) => void }
                        | { method_714: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_714: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_715: (arg0: { method_33: unknown }[], arg1: number) => void }
                    ) & { method_712: () => number }
                ).method_712();
                var13 = var12 + 0.1;
            }
        };
        this.method_717 = () => {
            if (!var1) {
                return undefined;
            }
            return var4;
        };
        this.method_718 = () => {
            if (!var1) {
                return undefined;
            }
            return var6;
        };
        this.method_7 = (
            arg0: number,
            arg1: number,
            arg2: { method_33: () => number }[],
            arg3: {
                // 858 obf: bootstrap._qwc
                method_711: () =>
                    | { method_712: () => number }
                    | { method_713: (arg0: { method_33: unknown }[], arg1: unknown) => void }
                    | { method_714: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    | { method_714: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                    | { method_715: (arg0: { method_33: unknown }[], arg1: number) => void };
            },
            arg4: {
                // 858 obf: bootstrap._kog
                method_710: () => number;
                // 858 obf: bootstrap._koe
                field_800: { value: number };
                // 858 obf: bootstrap._cit
                field_801: number;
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
        this.method_719 = () => {
            if (var6 !== undefined && var6.length > 0) {
                return var6[0];
            } else {
                return undefined;
            }
        };
        this.method_720 = () => {
            if (!var1) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                if (var6[var1_2].method_33() === AudioNodeType.GAIN) {
                    return var6[var1_2];
                }
            }
            return undefined;
        };
        this.method_721 = () => {
            if (!var1) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                if (var6[var1_2].method_33() === AudioNodeType.LOW_PASS) {
                    return var6[var1_2];
                }
            }
            return undefined;
        };
        this.method_722 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => {
            let var1 = this.method_721();
            if (arg0 === true) {
                if (var1 === undefined) {
                    (
                        var7.method_711() as (
                            | { method_712: () => number }
                            | { method_713: (arg0: { method_33: unknown }[], arg1: unknown) => void }
                            | { method_714: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_714: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_715: (arg0: { method_33: unknown }[], arg1: number) => void }
                        ) & { method_713: (arg0: { method_33: () => number }[], arg1: unknown) => void }
                    ).method_713(var6, this.method_723());
                    var1 = this.method_721();
                }
                if (var1 !== undefined) {
                    (
                        var7.method_711() as (
                            | { method_712: () => number }
                            | { method_713: (arg0: { method_33: unknown }[], arg1: unknown) => void }
                            | { method_714: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_714: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_715: (arg0: { method_33: unknown }[], arg1: number) => void }
                        ) & { method_714: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    ).method_714(var1, arg1, arg2, arg3);
                }
            } else if (var1 !== undefined) {
                (
                    var7.method_711() as (
                        | { method_712: () => number }
                        | { method_713: (arg0: { method_33: unknown }[], arg1: unknown) => void }
                        | { method_714: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_714: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_715: (arg0: { method_33: unknown }[], arg1: number) => void }
                    ) & { method_714: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void }
                ).method_714(var1, 22e3, 1, 1);
            }
        };
        this.method_724 = () => {
            return var3;
        };
        this.method_725 = () => {
            let var1 = this.method_724();
            let var2 = this.method_723();
            while (var2 != undefined) {
                var1 *= (var2 as typeof var2 & { method_724: () => number }).method_724();
                var2 = (var2 as typeof var2 & { method_723: () => unknown }).method_723();
            }
            return var1;
        };
        this.method_726 = () => {
            let var1 = this.method_717();
            let var2 = this.method_723();
            while (var2 != undefined) {
                var1! *= (var2 as typeof var2 & { method_717: () => number }).method_717();
                var2 = (var2 as typeof var2 & { method_723: () => unknown }).method_723();
            }
            return var1;
        };
        this.method_723 = () => {
            return var9;
        };
        this.updateData = () => {
            if (!var1) {
                return;
            }
            if (var8 !== undefined) {
                let var1_2: number;
                if (var8.method_710() !== undefined) {
                    var1_2 = var8.method_710();
                } else {
                    var1_2 = var8.field_800.value;
                }
                if (var8.field_801 !== undefined) {
                    var1_2 /= var8.field_801;
                }
                if (var4 !== var1_2 && var10 < 0) {
                    var10 = var1_2;
                    var11 = var4;
                    var12 = (
                        var7.method_711() as (
                            | { method_712: () => number }
                            | { method_713: (arg0: { method_33: unknown }[], arg1: unknown) => void }
                            | { method_714: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_714: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_715: (arg0: { method_33: unknown }[], arg1: number) => void }
                        ) & { method_712: () => number }
                    ).method_712();
                    var13 = var12 + 0.1;
                }
            }
            if (var10 >= 0) {
                const var2 = (
                    var7.method_711() as (
                        | { method_712: () => number }
                        | { method_713: (arg0: { method_33: unknown }[], arg1: unknown) => void }
                        | { method_714: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_714: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_715: (arg0: { method_33: unknown }[], arg1: number) => void }
                    ) & { method_712: () => number }
                ).method_712();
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
                    var7.method_711() as (
                        | { method_712: () => number }
                        | { method_713: (arg0: { method_33: unknown }[], arg1: unknown) => void }
                        | { method_714: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_714: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_715: (arg0: { method_33: unknown }[], arg1: number) => void }
                    ) & { method_715: (arg0: { method_33: () => number }[], arg1: number) => void }
                ).method_715(var6, var4);
                var5 = var4;
            }
        };
    }
}
