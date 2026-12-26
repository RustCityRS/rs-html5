import type { InterfaceDefinition } from '../../config/iftype/InterfaceDefinition';
// 783 obf: bootstrap.fe
export class ActiveComponent {
    // 783 obf: bootstrap.fe._ckj
    readonly field_1694: { method_2436: unknown };
    // 783 obf: bootstrap.fe._oei
    field_3928: { getParentLayerID: () => number } | null;
    // 783 obf: bootstrap.fe._oek
    private field_4066: {
        method_2528: () => unknown[];
        getInterfaceID: () => number;
        getStaticComponent: (arg0: number) => unknown;
    } | null;

    // 783 obf: bootstrap.fe.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._ckj
        field_1694: unknown;
    }) {
        if (arg0.field_1694 === undefined) {
            throw new Error('1560 ');
        }
        this.field_3928 = null;
        this.field_4066 = null;
        this.field_1694 = arg0.field_1694 as { method_2436: unknown };
    }

    // 783 obf: bootstrap.fe._dey
    method_2523(): unknown {
        return this.field_3928;
    }

    // 783 obf: bootstrap.fe._ney
    method_2540(arg0: unknown): void {
        this.field_3928 = arg0 as { getParentLayerID: () => number } | null;
    }

    // 783 obf: bootstrap.fe._nex
    method_2538(): unknown {
        return this.field_4066;
    }

    // 783 obf: bootstrap.fe._oel
    method_2539(arg0: unknown): void {
        this.field_4066 = arg0 as {
            method_2528: () => unknown[];
            getInterfaceID: () => number;
            getStaticComponent: (arg0: number) => unknown;
        } | null;
    }

    // 783 obf: bootstrap.fe._oem
    method_2541(): unknown {
        return this.field_4066!.method_2528()[this.field_3928!.getParentLayerID()];
    }

    // 783 obf: bootstrap.fe._oen
    method_2537(
        arg0: {
            method_3429: (arg0: number, arg1: unknown) => unknown;
            method_2439: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
        },
        arg1: number,
        arg2: unknown
    ): boolean | null {
        const var1 = arg0.method_3429(arg1, arg2);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_388();
            return false;
        } else {
            this.field_3928 = var1 as { getParentLayerID: () => number } | null;
            this.field_4066 = arg0.method_2439(arg1 >> 16, false, this.field_1694.method_2436) as {
                method_2528: () => unknown[];
                getInterfaceID: () => number;
                getStaticComponent: (arg0: number) => unknown;
            } | null;
            return true;
        }
    }

    // 783 obf: bootstrap.fe._oeo
    method_2542(
        arg0: { getStaticComponent: (arg0: number) => unknown; method_2439: (arg0: number, arg1: boolean, arg2: unknown) => unknown },
        arg1: number
    ): boolean | null {
        const var1 = arg0.getStaticComponent(arg1);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_388();
            return false;
        } else {
            this.field_3928 = var1 as { getParentLayerID: () => number } | null;
            this.field_4066 = arg0.method_2439(arg1 >> 16, false, this.field_1694.method_2436) as {
                method_2528: () => unknown[];
                getInterfaceID: () => number;
                getStaticComponent: (arg0: number) => unknown;
            } | null;
            return true;
        }
    }

    // 783 obf: bootstrap.fe._oeq
    method_3861(arg0: InterfaceDefinition | null, arg1: number): boolean | null {
        if (arg0 === undefined || arg0 === null) {
            throw new Error('1561 ');
        }
        this.field_4066 = arg0;
        if (this.field_4066.getInterfaceID() !== arg1 >> 16) {
            throw new Error('1562 ');
        }
        const var1 = this.field_4066.getStaticComponent(arg1 & 65535);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_388();
            return false;
        } else {
            this.field_3928 = var1 as { getParentLayerID: () => number } | null;
            return true;
        }
    }

    // 783 obf: bootstrap.fe._bki
    method_388(): void {
        this.field_3928 = null;
        this.field_4066 = null;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
