import type { InterfaceDefinition } from '../../config/iftype/InterfaceDefinition';
// 854 obf: bootstrap.bxf
export class ActiveComponent {
    // 854 obf: bootstrap.bxf._cpi
    readonly interfaceManager: { method_2734: unknown };
    // 854 obf: bootstrap.bxf._oze
    private field_3745: { getParentLayerID: () => number } | null;
    // 854 obf: bootstrap.bxf._ozf
    private field_3746: {
        method_2739: () => unknown[];
        getInterfaceID: () => number;
        getStaticComponent: (arg0: number) => unknown;
    } | null;

    // 854 obf: bootstrap.bxf.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._cpi
        interfaceManager: unknown;
    }) {
        if (arg0.interfaceManager === undefined) {
            throw new Error('1678 ');
        }
        this.field_3745 = null;
        this.field_3746 = null;
        this.interfaceManager = arg0.interfaceManager as { method_2734: unknown };
    }

    // 854 obf: bootstrap.bxf._dfa
    method_2520(): unknown {
        return this.field_3745;
    }

    // 854 obf: bootstrap.bxf._nzh
    method_2522(arg0: unknown): void {
        this.field_3745 = arg0 as { getParentLayerID: () => number } | null;
    }

    // 854 obf: bootstrap.bxf._nzg
    method_2521(): unknown {
        return this.field_3746;
    }

    // 854 obf: bootstrap.bxf._ozg
    method_2749(arg0: unknown): void {
        this.field_3746 = arg0 as {
            method_2739: () => unknown[];
            getInterfaceID: () => number;
            getStaticComponent: (arg0: number) => unknown;
        } | null;
    }

    // 854 obf: bootstrap.bxf._ozi
    method_2750(): unknown {
        return this.field_3746!.method_2739()[this.field_3745!.getParentLayerID()];
    }

    // 854 obf: bootstrap.bxf._ozj
    method_2748(
        arg0: {
            method_3150: (arg0: number, arg1: unknown) => unknown;
            method_2733: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
        },
        arg1: number,
        arg2: unknown
    ): boolean | null {
        const var1 = arg0.method_3150(arg1, arg2);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_64();
            return false;
        } else {
            this.field_3745 = var1 as { getParentLayerID: () => number } | null;
            this.field_3746 = arg0.method_2733(arg1 >> 16, false, this.interfaceManager.method_2734) as {
                method_2739: () => unknown[];
                getInterfaceID: () => number;
                getStaticComponent: (arg0: number) => unknown;
            } | null;
            return true;
        }
    }

    // 854 obf: bootstrap.bxf._ozl
    method_2751(
        arg0: { getStaticComponent: (arg0: number) => unknown; method_2733: (arg0: number, arg1: boolean, arg2: unknown) => unknown },
        arg1: number
    ): boolean | null {
        const var1 = arg0.getStaticComponent(arg1);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_64();
            return false;
        } else {
            this.field_3745 = var1 as { getParentLayerID: () => number } | null;
            this.field_3746 = arg0.method_2733(arg1 >> 16, false, this.interfaceManager.method_2734) as {
                method_2739: () => unknown[];
                getInterfaceID: () => number;
                getStaticComponent: (arg0: number) => unknown;
            } | null;
            return true;
        }
    }

    // 854 obf: bootstrap.bxf._ozn
    method_3486(arg0: InterfaceDefinition | null, arg1: number): boolean | null {
        if (arg0 === undefined || arg0 === null) {
            throw new Error('1679 ');
        }
        this.field_3746 = arg0;
        if (this.field_3746.getInterfaceID() !== arg1 >> 16) {
            throw new Error('1680 ');
        }
        const var1 = this.field_3746.getStaticComponent(arg1 & 65535);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_64();
            return false;
        } else {
            this.field_3745 = var1 as { getParentLayerID: () => number } | null;
            return true;
        }
    }

    // 854 obf: bootstrap.bxf._beq
    method_64(): void {
        this.field_3745 = null;
        this.field_3746 = null;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
