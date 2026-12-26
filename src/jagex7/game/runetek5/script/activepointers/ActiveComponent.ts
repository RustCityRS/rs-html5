import type { InterfaceDefinition } from '../../config/iftype/InterfaceDefinition';
// 789 obf: bootstrap.vz
export class ActiveComponent {
    // 789 obf: bootstrap.vz._coj
    readonly interfaceManager: { method_1782: unknown };
    // 789 obf: bootstrap.vz._okw
    field_3383: { getParentLayerID: () => number } | null;
    // 789 obf: bootstrap.vz._okx
    private field_3384: {
        method_3111: () => unknown[];
        getInterfaceID: () => number;
        getStaticComponent: (arg0: number) => unknown;
    } | null;

    // 789 obf: bootstrap.vz.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._coj
        interfaceManager: unknown;
    }) {
        if (arg0.interfaceManager === undefined) {
            throw new Error('1100 ');
        }
        this.field_3383 = null;
        this.field_3384 = null;
        this.interfaceManager = arg0.interfaceManager as { method_1782: unknown };
    }

    // 789 obf: bootstrap.vz._dgh
    method_2902(): unknown {
        return this.field_3383;
    }

    // 789 obf: bootstrap.vz._nmw
    method_2904(arg0: unknown): void {
        this.field_3383 = arg0 as { getParentLayerID: () => number } | null;
    }

    // 789 obf: bootstrap.vz._nmu
    method_2903(): unknown {
        return this.field_3384;
    }

    // 789 obf: bootstrap.vz._oky
    method_3112(arg0: unknown): void {
        this.field_3384 = arg0 as {
            method_3111: () => unknown[];
            getInterfaceID: () => number;
            getStaticComponent: (arg0: number) => unknown;
        } | null;
    }

    // 789 obf: bootstrap.vz._ola
    method_3113(): unknown {
        return this.field_3384!.method_3111()[this.field_3383!.getParentLayerID()];
    }

    // 789 obf: bootstrap.vz._olb
    method_3114(
        arg0: {
            method_3115: (arg0: number, arg1: unknown) => unknown;
            method_1789: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
        },
        arg1: number,
        arg2: unknown
    ): boolean | null {
        const var1 = arg0.method_3115(arg1, arg2);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_444();
            return false;
        } else {
            this.field_3383 = var1 as { getParentLayerID: () => number } | null;
            this.field_3384 = arg0.method_1789(arg1 >> 16, false, this.interfaceManager.method_1782) as {
                method_3111: () => unknown[];
                getInterfaceID: () => number;
                getStaticComponent: (arg0: number) => unknown;
            } | null;
            return true;
        }
    }

    // 789 obf: bootstrap.vz._olc
    method_3116(
        arg0: { getStaticComponent: (arg0: number) => unknown; method_1789: (arg0: number, arg1: boolean, arg2: unknown) => unknown },
        arg1: number
    ): boolean | null {
        const var1 = arg0.getStaticComponent(arg1);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_444();
            return false;
        } else {
            this.field_3383 = var1 as { getParentLayerID: () => number } | null;
            this.field_3384 = arg0.method_1789(arg1 >> 16, false, this.interfaceManager.method_1782) as {
                method_3111: () => unknown[];
                getInterfaceID: () => number;
                getStaticComponent: (arg0: number) => unknown;
            } | null;
            return true;
        }
    }

    // 789 obf: bootstrap.vz._old
    method_3117(arg0: InterfaceDefinition | null, arg1: number): boolean | null {
        if (arg0 === undefined || arg0 === null) {
            throw new Error('1101 ');
        }
        this.field_3384 = arg0;
        if (this.field_3384.getInterfaceID() !== arg1 >> 16) {
            throw new Error('1102 ');
        }
        const var1 = this.field_3384.getStaticComponent(arg1 & 65535);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_444();
            return false;
        } else {
            this.field_3383 = var1 as { getParentLayerID: () => number } | null;
            return true;
        }
    }

    // 789 obf: bootstrap.vz._bkh
    method_444(): void {
        this.field_3383 = null;
        this.field_3384 = null;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
