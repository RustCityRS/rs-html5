import type { InterfaceDefinition } from '../../config/iftype/InterfaceDefinition';
// 855 obf: bootstrap.xv
export class ActiveComponent {
    // 855 obf: bootstrap.xv._coj
    readonly interfaceManager: { method_2776: unknown };
    // 855 obf: bootstrap.xv._pab
    private field_2999: { getParentLayerID: () => number } | null;
    // 855 obf: bootstrap.xv._pae
    private field_3000: {
        method_2777: () => unknown[];
        getInterfaceID: () => number;
        getStaticComponent: (arg0: number) => unknown;
    } | null;

    // 855 obf: bootstrap.xv.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._coj
        interfaceManager: unknown;
    }) {
        if (arg0.interfaceManager === undefined) {
            throw new Error('1469 ');
        }
        this.field_2999 = null;
        this.field_3000 = null;
        this.interfaceManager = arg0.interfaceManager as { method_2776: unknown };
    }

    // 855 obf: bootstrap.xv._deq
    method_1247(): unknown {
        return this.field_2999;
    }

    // 855 obf: bootstrap.xv._nzp
    method_1261(arg0: unknown): void {
        this.field_2999 = arg0 as { getParentLayerID: () => number } | null;
    }

    // 855 obf: bootstrap.xv._nzn
    method_1260(): unknown {
        return this.field_3000;
    }

    // 855 obf: bootstrap.xv._pag
    method_2778(arg0: unknown): void {
        this.field_3000 = arg0 as {
            method_2777: () => unknown[];
            getInterfaceID: () => number;
            getStaticComponent: (arg0: number) => unknown;
        } | null;
    }

    // 855 obf: bootstrap.xv._pah
    method_2779(): unknown {
        return this.field_3000!.method_2777()[this.field_2999!.getParentLayerID()];
    }

    // 855 obf: bootstrap.xv._pai
    method_2780(
        arg0: {
            method_2781: (arg0: number, arg1: unknown) => unknown;
            method_1305: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
        },
        arg1: number,
        arg2: unknown
    ): boolean | null {
        const var1 = arg0.method_2781(arg1, arg2);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_380();
            return false;
        } else {
            this.field_2999 = var1 as { getParentLayerID: () => number } | null;
            this.field_3000 = arg0.method_1305(arg1 >> 16, false, this.interfaceManager.method_2776) as {
                method_2777: () => unknown[];
                getInterfaceID: () => number;
                getStaticComponent: (arg0: number) => unknown;
            } | null;
            return true;
        }
    }

    // 855 obf: bootstrap.xv._paj
    method_2782(
        arg0: { getStaticComponent: (arg0: number) => unknown; method_1305: (arg0: number, arg1: boolean, arg2: unknown) => unknown },
        arg1: number
    ): boolean | null {
        const var1 = arg0.getStaticComponent(arg1);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_380();
            return false;
        } else {
            this.field_2999 = var1 as { getParentLayerID: () => number } | null;
            this.field_3000 = arg0.method_1305(arg1 >> 16, false, this.interfaceManager.method_2776) as {
                method_2777: () => unknown[];
                getInterfaceID: () => number;
                getStaticComponent: (arg0: number) => unknown;
            } | null;
            return true;
        }
    }

    // 855 obf: bootstrap.xv._pal
    method_2783(arg0: InterfaceDefinition | null, arg1: number): boolean | null {
        if (arg0 === undefined || arg0 === null) {
            throw new Error('1470 ');
        }
        this.field_3000 = arg0;
        if (this.field_3000.getInterfaceID() !== arg1 >> 16) {
            throw new Error('1471 ');
        }
        const var1 = this.field_3000.getStaticComponent(arg1 & 65535);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_380();
            return false;
        } else {
            this.field_2999 = var1 as { getParentLayerID: () => number } | null;
            return true;
        }
    }

    // 855 obf: bootstrap.xv._bel
    method_380(): void {
        this.field_2999 = null;
        this.field_3000 = null;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
