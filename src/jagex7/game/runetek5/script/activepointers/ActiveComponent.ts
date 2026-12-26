import type { InterfaceDefinition } from '../../config/iftype/InterfaceDefinition';
// 822 obf: bootstrap.bir
export class ActiveComponent {
    // 822 obf: bootstrap.bir._coy
    readonly interfaceManager: { method_1807: unknown };
    // 822 obf: bootstrap.bir._ose
    private field_3850: { getParentLayerID: () => number } | null;
    // 822 obf: bootstrap.bir._osf
    private field_3851: {
        method_3145: () => unknown[];
        getInterfaceID: () => number;
        getStaticComponent: (arg0: number) => unknown;
    } | null;

    // 822 obf: bootstrap.bir.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._coy
        interfaceManager: unknown;
    }) {
        if (arg0.interfaceManager === undefined) {
            throw new Error('1410 ');
        }
        this.field_3850 = null;
        this.field_3851 = null;
        this.interfaceManager = arg0.interfaceManager as { method_1807: unknown };
    }

    // 822 obf: bootstrap.bir._dhf
    method_3218(): unknown {
        return this.field_3850;
    }

    // 822 obf: bootstrap.bir._nur
    method_3253(arg0: unknown): void {
        this.field_3850 = arg0 as { getParentLayerID: () => number } | null;
    }

    // 822 obf: bootstrap.bir._nuq
    method_3252(): unknown {
        return this.field_3851;
    }

    // 822 obf: bootstrap.bir._osg
    method_3677(arg0: unknown): void {
        this.field_3851 = arg0 as {
            method_3145: () => unknown[];
            getInterfaceID: () => number;
            getStaticComponent: (arg0: number) => unknown;
        } | null;
    }

    // 822 obf: bootstrap.bir._osi
    method_3678(): unknown {
        return this.field_3851!.method_3145()[this.field_3850!.getParentLayerID()];
    }

    // 822 obf: bootstrap.bir._osj
    method_3676(
        arg0: {
            method_3219: (arg0: number, arg1: unknown) => unknown;
            method_1814: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
        },
        arg1: number,
        arg2: unknown
    ): boolean | null {
        const var1 = arg0.method_3219(arg1, arg2);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_33();
            return false;
        } else {
            this.field_3850 = var1 as { getParentLayerID: () => number } | null;
            this.field_3851 = arg0.method_1814(arg1 >> 16, false, this.interfaceManager.method_1807) as {
                method_3145: () => unknown[];
                getInterfaceID: () => number;
                getStaticComponent: (arg0: number) => unknown;
            } | null;
            return true;
        }
    }

    // 822 obf: bootstrap.bir._osl
    method_3679(
        arg0: { getStaticComponent: (arg0: number) => unknown; method_1814: (arg0: number, arg1: boolean, arg2: unknown) => unknown },
        arg1: number
    ): boolean | null {
        const var1 = arg0.getStaticComponent(arg1);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_33();
            return false;
        } else {
            this.field_3850 = var1 as { getParentLayerID: () => number } | null;
            this.field_3851 = arg0.method_1814(arg1 >> 16, false, this.interfaceManager.method_1807) as {
                method_3145: () => unknown[];
                getInterfaceID: () => number;
                getStaticComponent: (arg0: number) => unknown;
            } | null;
            return true;
        }
    }

    // 822 obf: bootstrap.bir._osn
    method_3741(arg0: InterfaceDefinition | null, arg1: number): boolean | null {
        if (arg0 === undefined || arg0 === null) {
            throw new Error('1411 ');
        }
        this.field_3851 = arg0;
        if (this.field_3851.getInterfaceID() !== arg1 >> 16) {
            throw new Error('1412 ');
        }
        const var1 = this.field_3851.getStaticComponent(arg1 & 65535);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_33();
            return false;
        } else {
            this.field_3850 = var1 as { getParentLayerID: () => number } | null;
            return true;
        }
    }

    // 822 obf: bootstrap.bir._bkr
    method_33(): void {
        this.field_3850 = null;
        this.field_3851 = null;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
