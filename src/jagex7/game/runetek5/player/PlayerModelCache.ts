import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';

// 854 obf: bootstrap.kg.a
// 854 obf: bootstrap.kg
export class PlayerModelCache {
    // 854 obf: bootstrap.kg._ns
    readonly method_3753: (
        arg0: ModelRT7,
        arg1: Model,
        arg2: {
            // 854 obf: bootstrap._qai
            field_3888: number;
            // 854 obf: bootstrap._qak
            field_3889: { field_3524: unknown; field_3487: unknown }[];
            // 854 obf: bootstrap._qal
            field_3890: { method_1494: (arg0: unknown) => unknown }[];
            // 854 obf: bootstrap._qam
            field_3891: unknown;
            // 854 obf: bootstrap._qan
            field_3892: unknown;
        }
    ) => undefined;

    // 854 obf: bootstrap.kg._od
    readonly method_3754: (arg0: {
        // 854 obf: bootstrap._qai
        field_3888: number;
        // 854 obf: bootstrap._qak
        field_3889: { field_3524: unknown; field_3487: unknown }[];
        // 854 obf: bootstrap._qal
        field_3890: { method_1494: (arg0: unknown) => unknown }[];
        // 854 obf: bootstrap._qam
        field_3891: unknown;
        // 854 obf: bootstrap._qan
        field_3892: unknown;
    }) => {
        settings: {
            field_3888: unknown;
            field_3889: { field_3524: unknown; field_3487: unknown }[];
            field_3890: { method_1494: (arg0: { method_1494: unknown }) => unknown }[];
            field_3891: unknown;
            field_3892: unknown;
        };
        renderModel: { method_128: () => void };
        sourceModel: unknown;
    } | null;

    // 854 obf: bootstrap.kg._oe
    private readonly method_3755: () => void;

    // 854 obf: bootstrap.kg._jl
    method_302: () => void;

    // 854 obf: bootstrap.kg.<init>
    constructor() {
        const var1 = 4;
        const var2 = new Array<{
            settings: {
                field_3888: unknown;
                field_3889: { field_3524: unknown; field_3487: unknown }[];
                field_3890: { method_1494: (arg0: { method_1494: unknown }) => unknown }[];
                field_3891: unknown;
                field_3892: unknown;
            };
            renderModel: { method_128: () => void };
            sourceModel: unknown;
        }>(var1);
        const method_7955 = (
            arg0: {
                // 854 obf: bootstrap._qai
                field_3888: unknown;
                // 854 obf: bootstrap._qak
                field_3889: { field_3524: unknown; field_3487: unknown }[];
                // 854 obf: bootstrap._qal
                field_3890: { method_1494: (arg0: { method_1494: unknown }) => unknown }[];
                // 854 obf: bootstrap._qam
                field_3891: unknown;
                // 854 obf: bootstrap._qan
                field_3892: unknown;
            },
            arg1: {
                // 854 obf: bootstrap._qai
                field_3888: unknown;
                // 854 obf: bootstrap._qak
                field_3889: { field_3524: unknown; field_3487: unknown }[];
                // 854 obf: bootstrap._qal
                field_3890: { method_1494: (arg0: unknown) => unknown }[];
                // 854 obf: bootstrap._qam
                field_3891: unknown;
                // 854 obf: bootstrap._qan
                field_3892: unknown;
            }
        ): boolean => {
            if (arg0.field_3888 !== arg1.field_3888) {
                return false;
            }
            if (!method_7960(arg0.field_3889, arg1.field_3889)) {
                return false;
            }
            if (!method_7958(arg0.field_3890, arg1.field_3890)) {
                return false;
            }
            if (!(method_7959 as ((arg0: unknown[] | undefined, arg1: unknown) => boolean) & typeof method_7959)(arg0.field_3891 as unknown[] | undefined, arg1.field_3891)) {
                return false;
            }
            if (!(method_7959 as ((arg0: unknown[] | undefined, arg1: unknown) => boolean) & typeof method_7959)(arg0.field_3892 as unknown[] | undefined, arg1.field_3892)) {
                return false;
            }
            return true;
        };
        const method_7956 = (arg0: number) => {
            if (arg0 === 0) {
                return;
            }
            const var1 = var2[arg0];
            method_7957(arg0);
            var2[0] = var1;
        };
        const method_7957 = (arg0: number): void => {
            for (let var1 = arg0; var1 > 0; var1--) {
                var2[var1] = var2[var1 - 1];
            }
        };
        const method_7958 = (
            arg0?: { method_1494: (arg0: { method_1494: unknown }) => unknown }[],
            arg1?: { method_1494: (arg0: unknown) => unknown }[]
        ): boolean => {
            if (arg0 === undefined) {
                return arg1 === undefined;
            }
            if (arg1 === undefined) {
                return false;
            }
            if (arg0 === null) {
                return arg1 === null;
            }
            if (arg1 === null) {
                return false;
            }
            if (arg0.length !== arg1.length) {
                return false;
            }
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if (arg0[var1] === undefined || arg0[var1] === null || arg1[var1] === undefined || arg1[var1] === null) {
                    if (arg0[var1] !== arg1[var1]) {
                        return false;
                    }
                } else if (!arg0[var1].method_1494(arg1[var1])) {
                    return false;
                }
            }
            return true;
        };
        const method_7959 = (arg0?: unknown[], arg1?: unknown[]): boolean => {
            if (arg0 === undefined) {
                return arg1 === undefined;
            }
            if (arg1 === undefined) {
                return false;
            }
            if (arg0 === null) {
                return arg1 === null;
            }
            if (arg1 === null) {
                return false;
            }
            if (arg0.length !== arg1.length) {
                return false;
            }
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if (arg0[var1] !== arg1[var1]) {
                    return false;
                }
            }
            return true;
        };
        const method_7960 = (
            arg0?: { field_3524: unknown; field_3487: unknown }[],
            arg1?: { field_3524: unknown; field_3487: unknown }[]
        ): boolean => {
            if (arg0 === undefined) {
                return arg1 === undefined;
            }
            if (arg1 === undefined) {
                return false;
            }
            if (arg0 === null) {
                return arg1 === null;
            }
            if (arg1 === null) {
                return false;
            }
            if (arg0.length !== arg1.length) {
                return false;
            }
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if (arg0[var1] === undefined) {
                    if (arg1[var1] !== undefined) {
                        return false;
                    } else {
                        continue;
                    }
                }
                if (arg1[var1] === undefined) {
                    return false;
                }
                if (arg0[var1].field_3524 !== arg1[var1].field_3524) {
                    return false;
                }
                if (arg0[var1].field_3487 !== arg1[var1].field_3487) {
                    return false;
                }
            }
            return true;
        };
        this.method_3753 = (
            arg0: { method_129: () => void; method_128: () => void },
            arg1: Model,
            arg2: {
                // 854 obf: bootstrap._qai
                field_3888: unknown;
                // 854 obf: bootstrap._qak
                field_3889: { field_3524: unknown; field_3487: unknown }[];
                // 854 obf: bootstrap._qal
                field_3890: { method_1494: (arg0: unknown) => unknown }[];
                // 854 obf: bootstrap._qam
                field_3891: unknown;
                // 854 obf: bootstrap._qan
                field_3892: unknown;
            }
        ) => {
            if (arg0 === null || arg1 === null) {
                return;
            }
            for (let var1_2 = 0; var1_2 < var2.length; var1_2++) {
                if (var2[var1_2] !== undefined && method_7955(var2[var1_2].settings, arg2)) {
                    method_7956(var1_2);
                    return;
                }
            }
            let var2_2 = var2.length;
            if (var2_2 < var1) {
                var2_2++;
            } else if (var2[var2_2 - 1] !== undefined) {
                var2[var2_2 - 1].renderModel.method_128();
            }

            method_7957(var2_2 - 1);
            arg0.method_129();
            var2[0] = {
                renderModel: arg0,
                sourceModel: arg1,
                settings: arg2
            };
        };
        this.method_3754 = (arg0: {
            // 854 obf: bootstrap._qai
            field_3888: unknown;
            // 854 obf: bootstrap._qak
            field_3889: { field_3524: unknown; field_3487: unknown }[];
            // 854 obf: bootstrap._qal
            field_3890: { method_1494: (arg0: unknown) => unknown }[];
            // 854 obf: bootstrap._qam
            field_3891: unknown;
            // 854 obf: bootstrap._qan
            field_3892: unknown;
        }) => {
            for (let var1 = 0; var1 < var2.length; var1++) {
                if (var2[var1] !== undefined) {
                    if (method_7955(var2[var1].settings, arg0)) {
                        method_7956(var1);
                        return var2[0];
                    }
                }
            }
            return null;
        };
        this.method_3755 = () => {
            for (let var1 = 0; var1 < var2.length; var1++) {
                if (var2[var1] !== undefined) {
                    var2[var1].renderModel.method_128();
                }
            }
            var2.length = 0;
        };
        this.method_302 = () => {
            var10();
        };
        const var10 = this.method_3755;
    }
}
