import type { InterfaceDefinition } from '../../config/iftype/InterfaceDefinition';
// 780 obf: bootstrap.jl
export class ActiveComponent {
    // 780 obf: bootstrap.jl._cku
    readonly field_3094: { method_2752: unknown };
    // 780 obf: bootstrap.jl._ofc
    field_3949: { getParentLayerID: () => number } | null;
    // 780 obf: bootstrap.jl._ofe
    private field_3950: {
        method_2661: () => unknown[];
        getInterfaceID: () => number;
        getStaticComponent: (arg0: number) => unknown;
    } | null;

    // 780 obf: bootstrap.jl.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._cku
        field_3094: unknown;
    }) {
        if (arg0.field_3094 === undefined) {
            throw new Error('1276 ');
        }
        this.field_3949 = null;
        this.field_3950 = null;
        this.field_3094 = arg0.field_3094 as { method_2752: unknown };
    }

    // 780 obf: bootstrap.jl._dfg
    method_2503(): unknown {
        return this.field_3949;
    }

    // 780 obf: bootstrap.jl._nfu
    method_2505(arg0: unknown): void {
        this.field_3949 = arg0 as { getParentLayerID: () => number } | null;
    }

    // 780 obf: bootstrap.jl._nft
    method_2504(): unknown {
        return this.field_3950;
    }

    // 780 obf: bootstrap.jl._ofh
    method_3579(arg0: unknown): void {
        this.field_3950 = arg0 as {
            method_2661: () => unknown[];
            getInterfaceID: () => number;
            getStaticComponent: (arg0: number) => unknown;
        } | null;
    }

    // 780 obf: bootstrap.jl._ofi
    method_3580(): unknown {
        return this.field_3950!.method_2661()[this.field_3949!.getParentLayerID()];
    }

    // 780 obf: bootstrap.jl._ofj
    method_3578(
        arg0: {
            method_2669: (arg0: number, arg1: unknown) => unknown;
            method_2668: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
        },
        arg1: number,
        arg2: unknown
    ): boolean | null {
        const var1 = arg0.method_2669(arg1, arg2);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_179();
            return false;
        } else {
            this.field_3949 = var1 as { getParentLayerID: () => number } | null;
            this.field_3950 = arg0.method_2668(arg1 >> 16, false, this.field_3094.method_2752) as {
                method_2661: () => unknown[];
                getInterfaceID: () => number;
                getStaticComponent: (arg0: number) => unknown;
            } | null;
            return true;
        }
    }

    // 780 obf: bootstrap.jl._ofl
    method_3581(
        arg0: { getStaticComponent: (arg0: number) => unknown; method_2668: (arg0: number, arg1: boolean, arg2: unknown) => unknown },
        arg1: number
    ): boolean | null {
        const var1 = arg0.getStaticComponent(arg1);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_179();
            return false;
        } else {
            this.field_3949 = var1 as { getParentLayerID: () => number } | null;
            this.field_3950 = arg0.method_2668(arg1 >> 16, false, this.field_3094.method_2752) as {
                method_2661: () => unknown[];
                getInterfaceID: () => number;
                getStaticComponent: (arg0: number) => unknown;
            } | null;
            return true;
        }
    }

    // 780 obf: bootstrap.jl._ofm
    method_3750(arg0: InterfaceDefinition | null, arg1: number): boolean | null {
        if (arg0 === undefined || arg0 === null) {
            throw new Error('1277 ');
        }
        this.field_3950 = arg0;
        if (this.field_3950.getInterfaceID() !== arg1 >> 16) {
            throw new Error('1278 ');
        }
        const var1 = this.field_3950.getStaticComponent(arg1 & 65535);
        if (var1 === null) {
            return null;
        } else if (var1 === undefined) {
            this.method_179();
            return false;
        } else {
            this.field_3949 = var1 as { getParentLayerID: () => number } | null;
            return true;
        }
    }

    // 780 obf: bootstrap.jl._bkr
    method_179(): void {
        this.field_3949 = null;
        this.field_3950 = null;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
