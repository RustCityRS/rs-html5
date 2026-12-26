// 783 obf: bootstrap.bre
export class HookRequest {
    // 783 obf: bootstrap.bre._jvh
    private readonly field_3121: boolean;
    // 783 obf: bootstrap.bre._jvj
    private field_3122: boolean;
    // 783 obf: bootstrap.bre._jvl
    private readonly field_3123: unknown;
    // 783 obf: bootstrap.bre._jvn
    private readonly field_3124: unknown;
    // 783 obf: bootstrap.bre._jvp
    readonly field_3125!: number;
    // 783 obf: bootstrap.bre._jvq
    readonly field_3126!: number;
    // 783 obf: bootstrap.bre._jvr
    private readonly field_3127: unknown;
    // 783 obf: bootstrap.bre._jvs
    private readonly field_3128: unknown;
    // 783 obf: bootstrap.bre._jvt
    readonly field_3129!: number;
    // 783 obf: bootstrap.bre._jvu
    private readonly field_3130: unknown;
    // 783 obf: bootstrap.bre._jvw
    private readonly field_3131: unknown;
    // 783 obf: bootstrap.bre._jac
    readonly field_1779: number;
    // 783 obf: bootstrap.bre._th
    field_3132: unknown;

    // 783 obf: bootstrap.bre.<init>
    constructor(
        arg0: unknown,
        arg1: number,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: number,
        arg5?: number,
        arg6?: boolean,
        arg7?: unknown,
        arg8?: unknown,
        arg9?: number,
        arg10?: unknown,
        arg11?: unknown
    ) {
        this.field_3121 = false;
        this.field_3122 = false;
        if (arg2 !== undefined && arg3 !== undefined && arg4 !== undefined && arg5 !== undefined && arg6 !== undefined) {
            this.field_3123 = arg2;
            this.field_3124 = arg3;
            this.field_3125 = arg4;
            this.field_3126 = arg5;
            this.field_3121 = arg6;
        } else if (arg2 !== undefined && arg4 !== undefined && arg5 !== undefined && arg6 !== undefined) {
            this.field_3123 = arg2;
            this.field_3124 = null;
            this.field_3125 = arg4;
            this.field_3126 = arg5;
            this.field_3121 = arg6;
        } else if (arg2 !== undefined && arg7 !== undefined && arg8 !== undefined) {
            this.field_3123 = arg2;
            this.field_3124 = null;
            this.field_3127 = arg7;
            this.field_3128 = arg8;
        } else if (arg2 !== undefined && arg9 !== undefined && arg10 !== undefined) {
            this.field_3123 = arg2;
            this.field_3124 = null;
            this.field_3129 = arg9;
            this.field_3130 = arg10;
        } else if (arg2 !== undefined && arg3 !== undefined) {
            this.field_3123 = arg2;
            this.field_3124 = arg3;
        } else if (arg2 !== undefined) {
            this.field_3123 = arg2;
            this.field_3124 = null;
        }

        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1233 ');
        } else {
            this.field_3131 = arg0;
            this.field_1779 = arg1;
        }
        this.field_3132 = arg11;
    }

    // 783 obf: bootstrap.bre._jvx
    method_2735(): unknown {
        return this.field_3131;
    }

    // 783 obf: bootstrap.bre._jvy
    method_2736(): boolean {
        return this.field_3121;
    }

    // 783 obf: bootstrap.bre._jvz
    method_2737(): boolean {
        return this.field_3122;
    }

    // 783 obf: bootstrap.bre.cancel
    cancel(): void {
        this.field_3122 = true;
    }

    // 783 obf: bootstrap.bre._jwb
    method_2738(): unknown {
        return this.field_3123;
    }

    // 783 obf: bootstrap.bre._jwc
    method_2739(): number {
        return this.field_3125;
    }

    // 783 obf: bootstrap.bre._jwd
    method_2740(): number {
        return this.field_3126;
    }

    // 783 obf: bootstrap.bre._jwf
    method_2741(): number {
        return this.field_3129;
    }

    // 783 obf: bootstrap.bre._jwg
    method_2742(): unknown {
        return this.field_3124;
    }

    // 783 obf: bootstrap.bre._jwh
    method_2743(): unknown {
        return this.field_3127;
    }

    // 783 obf: bootstrap.bre._jwi
    method_2744(): unknown {
        return this.field_3128;
    }

    // 783 obf: bootstrap.bre._jwk
    method_2745(): unknown {
        return this.field_3130;
    }

    // 783 obf: bootstrap.bre._jwl
    method_2746(): unknown {
        return this.field_3132;
    }

    // 783 obf: bootstrap.bre._gaj
    method_198(): number {
        return this.field_1779;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
