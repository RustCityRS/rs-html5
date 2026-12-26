import type { InterfaceDefinition } from '../../config/iftype/InterfaceDefinition';
// 831 obf: bootstrap.ou
export class ActiveComponent {
    // 831 obf: bootstrap.ou._cpq
    readonly interfaceManager: { method_1808: unknown };
    // 831 obf: bootstrap.ou._ozn
    private field_4184: { getParentLayerID: () => number } | null;
    // 831 obf: bootstrap.ou._ozo
    private field_4185: {
        method_2316: () => unknown[];
        getInterfaceID: () => number;
        getStaticComponent: (arg0: number) => unknown;
    } | null;

    // 831 obf: bootstrap.ou.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._cpq
        interfaceManager: unknown;
    }) {
        if (arg0.interfaceManager === undefined) {
            throw new Error('673 ');
        }
        this.field_4184 = null;
        this.field_4185 = null;
        this.interfaceManager = arg0.interfaceManager as { method_1808: unknown };
    }

    // 831 obf: bootstrap.ou._dhi
    method_1917(): unknown {
        return this.field_4184;
    }

    // 831 obf: bootstrap.ou._oae
    method_1919(arg0: unknown): void {
        this.field_4184 = arg0 as { getParentLayerID: () => number } | null;
    }

    // 831 obf: bootstrap.ou._oad
    method_1918(): unknown {
        return this.field_4185;
    }

    // 831 obf: bootstrap.ou._ozp
    method_2333(arg0: unknown): void {
        this.field_4185 = arg0 as {
            method_2316: () => unknown[];
            getInterfaceID: () => number;
            getStaticComponent: (arg0: number) => unknown;
        } | null;
    }

    // 831 obf: bootstrap.ou._ozr
    method_2334(): unknown {
        return this.field_4185!.method_2316()[this.field_4184!.getParentLayerID()];
    }

    // 831 obf: bootstrap.ou._ozs
    method_2332(
        arg0: {
            method_3648: (arg0: number, arg1: unknown) => unknown;
            method_1815: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
        },
        arg1: number,
        arg2: unknown
    ): boolean | null {
        const var1 = arg0.method_3648(arg1, arg2);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_154();
            return false;
        } else {
            this.field_4184 = var1 as { getParentLayerID: () => number } | null;
            this.field_4185 = arg0.method_1815(arg1 >> 16, false, this.interfaceManager.method_1808) as {
                method_2316: () => unknown[];
                getInterfaceID: () => number;
                getStaticComponent: (arg0: number) => unknown;
            } | null;
            return true;
        }
    }

    // 831 obf: bootstrap.ou._ozt
    method_2337(
        arg0: { getStaticComponent: (arg0: number) => unknown; method_1815: (arg0: number, arg1: boolean, arg2: unknown) => unknown },
        arg1: number
    ): boolean | null {
        const var1 = arg0.getStaticComponent(arg1);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_154();
            return false;
        } else {
            this.field_4184 = var1 as { getParentLayerID: () => number } | null;
            this.field_4185 = arg0.method_1815(arg1 >> 16, false, this.interfaceManager.method_1808) as {
                method_2316: () => unknown[];
                getInterfaceID: () => number;
                getStaticComponent: (arg0: number) => unknown;
            } | null;
            return true;
        }
    }

    // 831 obf: bootstrap.ou._ozu
    method_2809(arg0: InterfaceDefinition | null, arg1: number): boolean | null {
        if (arg0 === undefined || arg0 === null) {
            throw new Error('674 ');
        }
        this.field_4185 = arg0;
        if (this.field_4185.getInterfaceID() !== arg1 >> 16) {
            throw new Error('675 ');
        }
        const var1 = this.field_4185.getStaticComponent(arg1 & 65535);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_154();
            return false;
        } else {
            this.field_4184 = var1 as { getParentLayerID: () => number } | null;
            return true;
        }
    }

    // 831 obf: bootstrap.ou._bfn
    method_154(): void {
        this.field_4184 = null;
        this.field_4185 = null;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
