import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';

// 855 obf: bootstrap.bxu.a
// 855 obf: bootstrap.bxu
export class PlayerModelCache {
    // 855 obf: bootstrap.bxu._nv
    readonly method_3054: (
        arg0: ModelRT7,
        arg1: Model,
        arg2: {
            // 855 obf: bootstrap._qba
            field_3292: number;
            // 855 obf: bootstrap._qbc
            field_3293: { field_3294: unknown; field_3098: unknown }[];
            // 855 obf: bootstrap._qbd
            field_3295: { method_1781: (arg0: unknown) => unknown }[];
            // 855 obf: bootstrap._qbf
            field_3296: unknown;
            // 855 obf: bootstrap._qbg
            field_3297: unknown;
        }
    ) => undefined;

    // 855 obf: bootstrap.bxu._oh
    readonly method_3055: (arg0: {
        // 855 obf: bootstrap._qba
        field_3292: number;
        // 855 obf: bootstrap._qbc
        field_3293: { field_3294: unknown; field_3098: unknown }[];
        // 855 obf: bootstrap._qbd
        field_3295: { method_1781: (arg0: unknown) => unknown }[];
        // 855 obf: bootstrap._qbf
        field_3296: unknown;
        // 855 obf: bootstrap._qbg
        field_3297: unknown;
    }) => {
        settings: {
            field_3292: unknown;
            field_3293: { field_3294: unknown; field_3098: unknown }[];
            field_3295: { method_1781: (arg0: { method_1781: unknown }) => unknown }[];
            field_3296: unknown;
            field_3297: unknown;
        };
        renderModel: { method_91: () => void };
        sourceModel: unknown;
    } | null;

    // 855 obf: bootstrap.bxu._oi
    private readonly method_3056: () => void;

    // 855 obf: bootstrap.bxu._jd
    method_93: () => void;

    // 855 obf: bootstrap.bxu.<init>
    constructor() {
        const var1 = 4;
        const var2 = new Array<{
            settings: {
                field_3292: unknown;
                field_3293: { field_3294: unknown; field_3098: unknown }[];
                field_3295: { method_1781: (arg0: { method_1781: unknown }) => unknown }[];
                field_3296: unknown;
                field_3297: unknown;
            };
            renderModel: { method_91: () => void };
            sourceModel: unknown;
        }>(var1);
        const method_7876 = (
            arg0: {
                // 855 obf: bootstrap._qba
                field_3292: unknown;
                // 855 obf: bootstrap._qbc
                field_3293: { field_3294: unknown; field_3098: unknown }[];
                // 855 obf: bootstrap._qbd
                field_3295: { method_1781: (arg0: { method_1781: unknown }) => unknown }[];
                // 855 obf: bootstrap._qbf
                field_3296: unknown;
                // 855 obf: bootstrap._qbg
                field_3297: unknown;
            },
            arg1: {
                // 855 obf: bootstrap._qba
                field_3292: unknown;
                // 855 obf: bootstrap._qbc
                field_3293: { field_3294: unknown; field_3098: unknown }[];
                // 855 obf: bootstrap._qbd
                field_3295: { method_1781: (arg0: unknown) => unknown }[];
                // 855 obf: bootstrap._qbf
                field_3296: unknown;
                // 855 obf: bootstrap._qbg
                field_3297: unknown;
            }
        ): boolean => {
            if (arg0.field_3292 !== arg1.field_3292) {
                return false;
            }
            if (!method_7881(arg0.field_3293, arg1.field_3293)) {
                return false;
            }
            if (!method_7879(arg0.field_3295, arg1.field_3295)) {
                return false;
            }
            if (!(method_7880 as ((arg0: unknown[] | undefined, arg1: unknown) => boolean) & typeof method_7880)(arg0.field_3296 as unknown[] | undefined, arg1.field_3296)) {
                return false;
            }
            if (!(method_7880 as ((arg0: unknown[] | undefined, arg1: unknown) => boolean) & typeof method_7880)(arg0.field_3297 as unknown[] | undefined, arg1.field_3297)) {
                return false;
            }
            return true;
        };
        const method_7877 = (arg0: number) => {
            if (arg0 === 0) {
                return;
            }
            const var1 = var2[arg0];
            method_7878(arg0);
            var2[0] = var1;
        };
        const method_7878 = (arg0: number): void => {
            for (let var1 = arg0; var1 > 0; var1--) {
                var2[var1] = var2[var1 - 1];
            }
        };
        const method_7879 = (
            arg0?: { method_1781: (arg0: { method_1781: unknown }) => unknown }[],
            arg1?: { method_1781: (arg0: unknown) => unknown }[]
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
                } else if (!arg0[var1].method_1781(arg1[var1])) {
                    return false;
                }
            }
            return true;
        };
        const method_7880 = (arg0?: unknown[], arg1?: unknown[]): boolean => {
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
        const method_7881 = (
            arg0?: { field_3294: unknown; field_3098: unknown }[],
            arg1?: { field_3294: unknown; field_3098: unknown }[]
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
                if (arg0[var1].field_3294 !== arg1[var1].field_3294) {
                    return false;
                }
                if (arg0[var1].field_3098 !== arg1[var1].field_3098) {
                    return false;
                }
            }
            return true;
        };
        this.method_3054 = (
            arg0: { method_90: () => void; method_91: () => void },
            arg1: Model,
            arg2: {
                // 855 obf: bootstrap._qba
                field_3292: unknown;
                // 855 obf: bootstrap._qbc
                field_3293: { field_3294: unknown; field_3098: unknown }[];
                // 855 obf: bootstrap._qbd
                field_3295: { method_1781: (arg0: unknown) => unknown }[];
                // 855 obf: bootstrap._qbf
                field_3296: unknown;
                // 855 obf: bootstrap._qbg
                field_3297: unknown;
            }
        ) => {
            if (arg0 === null || arg1 === null) {
                return;
            }
            for (let var1_2 = 0; var1_2 < var2.length; var1_2++) {
                if (var2[var1_2] !== undefined && method_7876(var2[var1_2].settings, arg2)) {
                    method_7877(var1_2);
                    return;
                }
            }
            let var2_2 = var2.length;
            if (var2_2 < var1) {
                var2_2++;
            } else if (var2[var2_2 - 1] !== undefined) {
                var2[var2_2 - 1].renderModel.method_91();
            }

            method_7878(var2_2 - 1);
            arg0.method_90();
            var2[0] = {
                renderModel: arg0,
                sourceModel: arg1,
                settings: arg2
            };
        };
        this.method_3055 = (arg0: {
            // 855 obf: bootstrap._qba
            field_3292: unknown;
            // 855 obf: bootstrap._qbc
            field_3293: { field_3294: unknown; field_3098: unknown }[];
            // 855 obf: bootstrap._qbd
            field_3295: { method_1781: (arg0: unknown) => unknown }[];
            // 855 obf: bootstrap._qbf
            field_3296: unknown;
            // 855 obf: bootstrap._qbg
            field_3297: unknown;
        }) => {
            for (let var1 = 0; var1 < var2.length; var1++) {
                if (var2[var1] !== undefined) {
                    if (method_7876(var2[var1].settings, arg0)) {
                        method_7877(var1);
                        return var2[0];
                    }
                }
            }
            return null;
        };
        this.method_3056 = () => {
            for (let var1 = 0; var1 < var2.length; var1++) {
                if (var2[var1] !== undefined) {
                    var2[var1].renderModel.method_91();
                }
            }
            var2.length = 0;
        };
        this.method_93 = () => {
            var10();
        };
        const var10 = this.method_3056;
    }
}
