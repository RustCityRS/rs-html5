import type { InterfaceDefinition } from '../../config/iftype/InterfaceDefinition';
// 858 obf: bootstrap.bkn
export class ActiveComponent {
    // 858 obf: bootstrap.bkn._cpt
    readonly interfaceManager: { method_1682: unknown };
    // 858 obf: bootstrap.bkn._ozb
    private field_1929: { getParentLayerID: () => number } | null;
    // 858 obf: bootstrap.bkn._ozd
    private field_1930: {
        method_1685: () => unknown[];
        getInterfaceID: () => number;
        getStaticComponent: (arg0: number) => unknown;
    } | null;

    // 858 obf: bootstrap.bkn.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._cpt
        interfaceManager: unknown;
    }) {
        if (arg0.interfaceManager === undefined) {
            throw new Error('1542 ');
        }
        this.field_1929 = null;
        this.field_1930 = null;
        this.interfaceManager = arg0.interfaceManager as { method_1682: unknown };
    }

    // 858 obf: bootstrap.bkn._dfe
    method_1606(): unknown {
        return this.field_1929;
    }

    // 858 obf: bootstrap.bkn._nzh
    method_1608(arg0: unknown): void {
        this.field_1929 = arg0 as { getParentLayerID: () => number } | null;
    }

    // 858 obf: bootstrap.bkn._nzf
    method_1607(): unknown {
        return this.field_1930;
    }

    // 858 obf: bootstrap.bkn._ozf
    method_1700(arg0: unknown): void {
        this.field_1930 = arg0 as {
            method_1685: () => unknown[];
            getInterfaceID: () => number;
            getStaticComponent: (arg0: number) => unknown;
        } | null;
    }

    // 858 obf: bootstrap.bkn._ozg
    method_1701(): unknown {
        return this.field_1930!.method_1685()[this.field_1929!.getParentLayerID()];
    }

    // 858 obf: bootstrap.bkn._ozh
    method_1699(
        arg0: {
            method_1788: (arg0: number, arg1: number) => unknown;
            getInterface: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
        },
        arg1: number,
        arg2: number
    ): boolean | null {
        const var1 = arg0.method_1788(arg1, arg2);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.reset();
            return false;
        } else {
            this.field_1929 = var1 as { getParentLayerID: () => number } | null;
            this.field_1930 = arg0.getInterface(arg1 >> 16, false, this.interfaceManager.method_1682) as {
                method_1685: () => unknown[];
                getInterfaceID: () => number;
                getStaticComponent: (arg0: number) => unknown;
            } | null;
            return true;
        }
    }

    // 858 obf: bootstrap.bkn._ozi
    method_1704(
        arg0: { getStaticComponent: (arg0: number) => unknown; getInterface: (arg0: number, arg1: boolean, arg2: unknown) => unknown },
        arg1: number
    ): boolean | null {
        const var1 = arg0.getStaticComponent(arg1);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.reset();
            return false;
        } else {
            this.field_1929 = var1 as { getParentLayerID: () => number } | null;
            this.field_1930 = arg0.getInterface(arg1 >> 16, false, this.interfaceManager.method_1682) as {
                method_1685: () => unknown[];
                getInterfaceID: () => number;
                getStaticComponent: (arg0: number) => unknown;
            } | null;
            return true;
        }
    }

    // 858 obf: bootstrap.bkn._ozk
    method_2222(arg0: InterfaceDefinition | null, arg1: number): boolean | null {
        if (arg0 === undefined || arg0 === null) {
            throw new Error('1543 ');
        }
        this.field_1930 = arg0;
        if (this.field_1930.getInterfaceID() !== arg1 >> 16) {
            throw new Error('1544 ');
        }
        const var1 = this.field_1930.getStaticComponent(arg1 & 65535);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.reset();
            return false;
        } else {
            this.field_1929 = var1 as { getParentLayerID: () => number } | null;
            return true;
        }
    }

    // 858 obf: bootstrap.bkn._bff
    reset(): void {
        this.field_1929 = null;
        this.field_1930 = null;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
