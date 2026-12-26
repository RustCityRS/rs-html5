import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';

// 858 obf: bootstrap.ws.a
// 858 obf: bootstrap.ws
export class PlayerModelCache {
    // 858 obf: bootstrap.ws._ni
    readonly method_1936: (
        arg0: ModelRT7,
        arg1: Model,
        arg2: {
            // 858 obf: bootstrap._pzr
            field_1722: number;
            // 858 obf: bootstrap._pzs
            field_1723: { field_1724: unknown; field_1615: unknown }[];
            // 858 obf: bootstrap._pzt
            field_1725: { equals: (arg0: unknown) => unknown }[];
            // 858 obf: bootstrap._pzv
            field_1726: unknown;
            // 858 obf: bootstrap._pzw
            field_1727: unknown;
        }
    ) => undefined;

    // 858 obf: bootstrap.ws._nu
    readonly method_1937: (arg0: {
        // 858 obf: bootstrap._pzr
        field_1722: number;
        // 858 obf: bootstrap._pzs
        field_1723: { field_1724: unknown; field_1615: unknown }[];
        // 858 obf: bootstrap._pzt
        field_1725: { equals: (arg0: unknown) => unknown }[];
        // 858 obf: bootstrap._pzv
        field_1726: unknown;
        // 858 obf: bootstrap._pzw
        field_1727: unknown;
    }) => {
        settings: {
            field_1722: unknown;
            field_1723: { field_1724: unknown; field_1615: unknown }[];
            field_1725: { equals: (arg0: { equals: unknown }) => unknown }[];
            field_1726: unknown;
            field_1727: unknown;
        };
        renderModel: { decRefCount: () => void };
        sourceModel: unknown;
    } | null;

    // 858 obf: bootstrap.ws._nv
    private readonly method_1938: () => void;

    // 858 obf: bootstrap.ws._iv
    destroy: () => void;

    // 858 obf: bootstrap.ws.<init>
    constructor() {
        const var1 = 4;
        const var2 = new Array<{
            settings: {
                field_1722: unknown;
                field_1723: { field_1724: unknown; field_1615: unknown }[];
                field_1725: { equals: (arg0: { equals: unknown }) => unknown }[];
                field_1726: unknown;
                field_1727: unknown;
            };
            renderModel: { decRefCount: () => void };
            sourceModel: unknown;
        }>(var1);
        const method_6572 = (
            arg0: {
                // 858 obf: bootstrap._pzr
                field_1722: unknown;
                // 858 obf: bootstrap._pzs
                field_1723: { field_1724: unknown; field_1615: unknown }[];
                // 858 obf: bootstrap._pzt
                field_1725: { equals: (arg0: { equals: unknown }) => unknown }[];
                // 858 obf: bootstrap._pzv
                field_1726: unknown;
                // 858 obf: bootstrap._pzw
                field_1727: unknown;
            },
            arg1: {
                // 858 obf: bootstrap._pzr
                field_1722: unknown;
                // 858 obf: bootstrap._pzs
                field_1723: { field_1724: unknown; field_1615: unknown }[];
                // 858 obf: bootstrap._pzt
                field_1725: { equals: (arg0: unknown) => unknown }[];
                // 858 obf: bootstrap._pzv
                field_1726: unknown;
                // 858 obf: bootstrap._pzw
                field_1727: unknown;
            }
        ): boolean => {
            if (arg0.field_1722 !== arg1.field_1722) {
                return false;
            }
            if (!method_6577(arg0.field_1723, arg1.field_1723)) {
                return false;
            }
            if (!method_6575(arg0.field_1725, arg1.field_1725)) {
                return false;
            }
            if (!(method_6576 as ((arg0: unknown[] | undefined, arg1: unknown) => boolean) & typeof method_6576)(arg0.field_1726 as unknown[] | undefined, arg1.field_1726)) {
                return false;
            }
            if (!(method_6576 as ((arg0: unknown[] | undefined, arg1: unknown) => boolean) & typeof method_6576)(arg0.field_1727 as unknown[] | undefined, arg1.field_1727)) {
                return false;
            }
            return true;
        };
        const method_6573 = (arg0: number) => {
            if (arg0 === 0) {
                return;
            }
            const var1 = var2[arg0];
            method_6574(arg0);
            var2[0] = var1;
        };
        const method_6574 = (arg0: number): void => {
            for (let var1 = arg0; var1 > 0; var1--) {
                var2[var1] = var2[var1 - 1];
            }
        };
        const method_6575 = (
            arg0?: { equals: (arg0: { equals: unknown }) => unknown }[],
            arg1?: { equals: (arg0: unknown) => unknown }[]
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
                } else if (!arg0[var1].equals(arg1[var1])) {
                    return false;
                }
            }
            return true;
        };
        const method_6576 = (arg0?: unknown[], arg1?: unknown[]): boolean => {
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
        const method_6577 = (
            arg0?: { field_1724: unknown; field_1615: unknown }[],
            arg1?: { field_1724: unknown; field_1615: unknown }[]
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
                if (arg0[var1].field_1724 !== arg1[var1].field_1724) {
                    return false;
                }
                if (arg0[var1].field_1615 !== arg1[var1].field_1615) {
                    return false;
                }
            }
            return true;
        };
        this.method_1936 = (
            arg0: { incRefCount: () => void; decRefCount: () => void },
            arg1: Model,
            arg2: {
                // 858 obf: bootstrap._pzr
                field_1722: unknown;
                // 858 obf: bootstrap._pzs
                field_1723: { field_1724: unknown; field_1615: unknown }[];
                // 858 obf: bootstrap._pzt
                field_1725: { equals: (arg0: unknown) => unknown }[];
                // 858 obf: bootstrap._pzv
                field_1726: unknown;
                // 858 obf: bootstrap._pzw
                field_1727: unknown;
            }
        ) => {
            if (arg0 === null || arg1 === null) {
                return;
            }
            for (let var1_2 = 0; var1_2 < var2.length; var1_2++) {
                if (var2[var1_2] !== undefined && method_6572(var2[var1_2].settings, arg2)) {
                    method_6573(var1_2);
                    return;
                }
            }
            let var2_2 = var2.length;
            if (var2_2 < var1) {
                var2_2++;
            } else if (var2[var2_2 - 1] !== undefined) {
                var2[var2_2 - 1].renderModel.decRefCount();
            }

            method_6574(var2_2 - 1);
            arg0.incRefCount();
            var2[0] = {
                renderModel: arg0,
                sourceModel: arg1,
                settings: arg2
            };
        };
        this.method_1937 = (arg0: {
            // 858 obf: bootstrap._pzr
            field_1722: unknown;
            // 858 obf: bootstrap._pzs
            field_1723: { field_1724: unknown; field_1615: unknown }[];
            // 858 obf: bootstrap._pzt
            field_1725: { equals: (arg0: unknown) => unknown }[];
            // 858 obf: bootstrap._pzv
            field_1726: unknown;
            // 858 obf: bootstrap._pzw
            field_1727: unknown;
        }) => {
            for (let var1 = 0; var1 < var2.length; var1++) {
                if (var2[var1] !== undefined) {
                    if (method_6572(var2[var1].settings, arg0)) {
                        method_6573(var1);
                        return var2[0];
                    }
                }
            }
            return null;
        };
        this.method_1938 = () => {
            for (let var1 = 0; var1 < var2.length; var1++) {
                if (var2[var1] !== undefined) {
                    var2[var1].renderModel.decRefCount();
                }
            }
            var2.length = 0;
        };
        this.destroy = () => {
            var10();
        };
        const var10 = this.method_1938;
    }
}
