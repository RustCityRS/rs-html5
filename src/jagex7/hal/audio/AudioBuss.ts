import { AudioNodeType } from './AudioNodeType';

// 789 obf: bootstrap.ga.a
// 789 obf: bootstrap.ga
export class AudioBuss {
    // 789 obf: bootstrap.ga._nsx
    readonly method_158: () => boolean;

    // 789 obf: bootstrap.ga._ber
    readonly getID: () => number | undefined;

    // 789 obf: bootstrap.ga._nsz
    readonly method_1075: (arg0: number) => void;

    // 789 obf: bootstrap.ga._ntb
    readonly method_1076: () => number | undefined;

    // 789 obf: bootstrap.ga._ntc
    readonly method_1077: () => { method_1072: () => number }[] | undefined;

    // 789 obf: bootstrap.ga._bi
    method_27: (
        arg0: number,
        arg1: number,
        arg2: { method_1072: () => number }[],
        arg3: {
            // 789 obf: bootstrap._qev
            method_1069: () =>
                | { method_1070: () => number }
                | { method_1071: (arg0: { method_1072: unknown }[], arg1: unknown) => void }
                | { method_1073: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                | { method_1073: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                | { method_1074: (arg0: { method_1072: unknown }[], arg1: number) => void };
        },
        arg4: {
            // 789 obf: bootstrap._kga
            method_1068: () => number;
            // 789 obf: bootstrap._kfz
            field_1152: { value: number };
            // 789 obf: bootstrap._cht
            field_1153: number;
        },
        arg5: unknown
    ) => boolean;

    // 789 obf: bootstrap.ga._nte
    readonly method_1078: () => { method_1072: () => number } | undefined;

    // 789 obf: bootstrap.ga._ntf
    readonly method_1079: () => { method_1072: () => number } | undefined;

    // 789 obf: bootstrap.ga._ntg
    private readonly method_1080: () => { method_1072: () => number } | undefined;

    // 789 obf: bootstrap.ga._nth
    readonly method_1081: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => void;

    // 789 obf: bootstrap.ga._nti
    readonly method_1083: () => number;

    // 789 obf: bootstrap.ga._ntj
    readonly method_1084: () => number;

    // 789 obf: bootstrap.ga._ntl
    readonly method_1085: () => number | undefined;

    // 789 obf: bootstrap.ga._ntn
    readonly method_1082: () => unknown;

    // 789 obf: bootstrap.ga._buh
    readonly method_1086: () => undefined;

    // 789 obf: bootstrap.ga.<init>
    constructor() {
        let var1 = false;
        let var2 = -1;
        let var3 = 1;
        let var4 = 1;
        let var5 = -1;
        let var6: { method_1072: () => number }[];
        let var7: {
            // 789 obf: bootstrap._qev
            method_1069: () =>
                | { method_1070: () => number }
                | { method_1071: (arg0: { method_1072: unknown }[], arg1: unknown) => void }
                | { method_1073: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                | { method_1073: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                | { method_1074: (arg0: { method_1072: unknown }[], arg1: number) => void };
        };
        let var8: {
            // 789 obf: bootstrap._kga
            method_1068: () => number;
            // 789 obf: bootstrap._kfz
            field_1152: { value: number };
            // 789 obf: bootstrap._cht
            field_1153: number;
        };
        let var9: unknown;
        let var10: number;
        let var11: number;
        let var12: number;
        let var13: number;
        this.method_158 = () => {
            return var1;
        };
        this.getID = () => {
            if (!var1) {
                return undefined;
            }
            return var2;
        };
        this.method_1075 = (arg0: number) => {
            if (var8 == undefined) {
                var10 = arg0;
                var11 = var4;
                var12 = (
                    var7.method_1069() as (
                        | { method_1070: () => number }
                        | { method_1071: (arg0: { method_1072: unknown }[], arg1: unknown) => void }
                        | { method_1073: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1073: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1074: (arg0: { method_1072: unknown }[], arg1: number) => void }
                    ) & { method_1070: () => number }
                ).method_1070();
                var13 = var12 + 0.1;
            }
        };
        this.method_1076 = () => {
            if (!var1) {
                return undefined;
            }
            return var4;
        };
        this.method_1077 = () => {
            if (!var1) {
                return undefined;
            }
            return var6;
        };
        this.method_27 = (
            arg0: number,
            arg1: number,
            arg2: { method_1072: () => number }[],
            arg3: {
                // 789 obf: bootstrap._qev
                method_1069: () =>
                    | { method_1070: () => number }
                    | { method_1071: (arg0: { method_1072: unknown }[], arg1: unknown) => void }
                    | { method_1073: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    | { method_1073: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                    | { method_1074: (arg0: { method_1072: unknown }[], arg1: number) => void };
            },
            arg4: {
                // 789 obf: bootstrap._kga
                method_1068: () => number;
                // 789 obf: bootstrap._kfz
                field_1152: { value: number };
                // 789 obf: bootstrap._cht
                field_1153: number;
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
        this.method_1078 = () => {
            if (var6 !== undefined && var6.length > 0) {
                return var6[0];
            } else {
                return undefined;
            }
        };
        this.method_1079 = () => {
            if (!var1) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                if (var6[var1_2].method_1072() === AudioNodeType.field_1141) {
                    return var6[var1_2];
                }
            }
            return undefined;
        };
        this.method_1080 = () => {
            if (!var1) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var6.length; var1_2++) {
                if (var6[var1_2].method_1072() === AudioNodeType.field_1145) {
                    return var6[var1_2];
                }
            }
            return undefined;
        };
        this.method_1081 = (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown) => {
            let var1 = this.method_1080();
            if (arg0 === true) {
                if (var1 === undefined) {
                    (
                        var7.method_1069() as (
                            | { method_1070: () => number }
                            | { method_1071: (arg0: { method_1072: unknown }[], arg1: unknown) => void }
                            | { method_1073: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1073: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1074: (arg0: { method_1072: unknown }[], arg1: number) => void }
                        ) & { method_1071: (arg0: { method_1072: () => number }[], arg1: unknown) => void }
                    ).method_1071(var6, this.method_1082());
                    var1 = this.method_1080();
                }
                if (var1 !== undefined) {
                    (
                        var7.method_1069() as (
                            | { method_1070: () => number }
                            | { method_1071: (arg0: { method_1072: unknown }[], arg1: unknown) => void }
                            | { method_1073: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1073: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1074: (arg0: { method_1072: unknown }[], arg1: number) => void }
                        ) & { method_1073: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                    ).method_1073(var1, arg1, arg2, arg3);
                }
            } else if (var1 !== undefined) {
                (
                    var7.method_1069() as (
                        | { method_1070: () => number }
                        | { method_1071: (arg0: { method_1072: unknown }[], arg1: unknown) => void }
                        | { method_1073: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1073: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1074: (arg0: { method_1072: unknown }[], arg1: number) => void }
                    ) & { method_1073: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void }
                ).method_1073(var1, 22e3, 1, 1);
            }
        };
        this.method_1083 = () => {
            return var3;
        };
        this.method_1084 = () => {
            let var1 = this.method_1083();
            let var2 = this.method_1082();
            while (var2 != undefined) {
                var1 *= (var2 as typeof var2 & { method_1083: () => number }).method_1083();
                var2 = (var2 as typeof var2 & { method_1082: () => unknown }).method_1082();
            }
            return var1;
        };
        this.method_1085 = () => {
            let var1 = this.method_1076();
            let var2 = this.method_1082();
            while (var2 != undefined) {
                var1! *= (var2 as typeof var2 & { method_1076: () => number }).method_1076();
                var2 = (var2 as typeof var2 & { method_1082: () => unknown }).method_1082();
            }
            return var1;
        };
        this.method_1082 = () => {
            return var9;
        };
        this.method_1086 = () => {
            if (!var1) {
                return;
            }
            if (var8 !== undefined) {
                let var1_2: number;
                if (var8.method_1068() !== undefined) {
                    var1_2 = var8.method_1068();
                } else {
                    var1_2 = var8.field_1152.value;
                }
                if (var8.field_1153 !== undefined) {
                    var1_2 /= var8.field_1153;
                }
                if (var4 !== var1_2 && var10 < 0) {
                    var10 = var1_2;
                    var11 = var4;
                    var12 = (
                        var7.method_1069() as (
                            | { method_1070: () => number }
                            | { method_1071: (arg0: { method_1072: unknown }[], arg1: unknown) => void }
                            | { method_1073: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                            | { method_1073: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                            | { method_1074: (arg0: { method_1072: unknown }[], arg1: number) => void }
                        ) & { method_1070: () => number }
                    ).method_1070();
                    var13 = var12 + 0.1;
                }
            }
            if (var10 >= 0) {
                const var2 = (
                    var7.method_1069() as (
                        | { method_1070: () => number }
                        | { method_1071: (arg0: { method_1072: unknown }[], arg1: unknown) => void }
                        | { method_1073: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1073: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1074: (arg0: { method_1072: unknown }[], arg1: number) => void }
                    ) & { method_1070: () => number }
                ).method_1070();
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
                    var7.method_1069() as (
                        | { method_1070: () => number }
                        | { method_1071: (arg0: { method_1072: unknown }[], arg1: unknown) => void }
                        | { method_1073: (arg0: undefined, arg1: unknown, arg2: unknown, arg3: unknown) => void }
                        | { method_1073: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void }
                        | { method_1074: (arg0: { method_1072: unknown }[], arg1: number) => void }
                    ) & { method_1074: (arg0: { method_1072: () => number }[], arg1: number) => void }
                ).method_1074(var6, var4);
                var5 = var4;
            }
        };
    }
}
