// 854 obf: bootstrap.cap
export type HookRequest = HookRequestImpl;
// 854 obf: bootstrap.cap
class HookRequestImpl {
    // 854 obf: bootstrap.cap._kfs
    private readonly field_3317: boolean;
    // 854 obf: bootstrap.cap._kft
    private field_3318: boolean;
    // 854 obf: bootstrap.cap._kfu
    private readonly field_3319: unknown;
    // 854 obf: bootstrap.cap._kfv
    private readonly field_3320: unknown;
    // 854 obf: bootstrap.cap._kfx
    readonly field_3321!: number;
    // 854 obf: bootstrap.cap._kfz
    readonly field_3322!: number;
    // 854 obf: bootstrap.cap._kga
    private readonly field_3323: unknown;
    // 854 obf: bootstrap.cap._kgb
    private readonly field_3324: unknown;
    // 854 obf: bootstrap.cap._kgd
    readonly field_3325!: number;
    // 854 obf: bootstrap.cap._kge
    readonly field_3326!: number;
    // 854 obf: bootstrap.cap._kgg
    readonly field_3327!: number;
    // 854 obf: bootstrap.cap._kgh
    private readonly field_3328: unknown;
    // 854 obf: bootstrap.cap._kgj
    private readonly field_3329: unknown;
    // 854 obf: bootstrap.cap._jkt
    readonly field_1729: number;
    // 854 obf: bootstrap.cap._tj
    field_3330: unknown;

    // 854 obf: bootstrap.cap.<init>
    constructor(
        arg0?: unknown,
        arg1?: number,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: number,
        arg5?: number,
        arg6?: boolean,
        arg7?: unknown,
        arg8?: number | undefined,
        arg9?: number,
        arg10?: string | undefined,
        arg11?: number,
        arg12?: number,
        arg13?: number
    );
    // 854 obf: bootstrap.cap.<init>
    constructor(
        arg0?: unknown,
        arg1?: number,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: number,
        arg5?: number,
        arg6?: boolean,
        arg7?: unknown,
        arg8?: unknown,
        arg9?: number,
        arg10?: unknown,
        arg11?: unknown,
        arg12?: number,
        arg13?: number
    ) {
        this.field_3317 = false;
        this.field_3318 = false;
        if (arg2 !== undefined && arg3 !== undefined && arg4 !== undefined && arg5 !== undefined && arg6 !== undefined) {
            this.field_3319 = arg2;
            this.field_3320 = arg3;
            this.field_3321 = arg4;
            this.field_3322 = arg5;
            this.field_3317 = arg6;
        } else if (arg2 !== undefined && arg4 !== undefined && arg5 !== undefined && arg6 !== undefined) {
            this.field_3319 = arg2;
            this.field_3320 = null;
            this.field_3321 = arg4;
            this.field_3322 = arg5;
            this.field_3317 = arg6;
        } else if (arg2 !== undefined && arg7 !== undefined && arg8 !== undefined) {
            this.field_3319 = arg2;
            this.field_3320 = null;
            this.field_3323 = arg7;
            this.field_3324 = arg8;
        } else if (arg2 !== undefined && arg12 !== undefined && arg13 !== undefined) {
            this.field_3319 = arg2;
            this.field_3325 = arg12;
            this.field_3326 = arg13;
        } else if (arg2 !== undefined && arg9 !== undefined && arg10 !== undefined) {
            this.field_3319 = arg2;
            this.field_3320 = null;
            this.field_3327 = arg9;
            this.field_3328 = arg10;
        } else if (arg2 !== undefined && arg3 !== undefined) {
            this.field_3319 = arg2;
            this.field_3320 = arg3;
        } else if (arg2 !== undefined) {
            this.field_3319 = arg2;
            this.field_3320 = null;
        }

        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1343 ');
        } else {
            this.field_3329 = arg0;
            this.field_1729 = arg1;
        }
        this.field_3330 = arg11;
    }

    // 854 obf: bootstrap.cap._kgk
    method_2754(): unknown {
        return this.field_3329;
    }

    // 854 obf: bootstrap.cap._kgm
    method_2755(): boolean {
        return this.field_3317;
    }

    // 854 obf: bootstrap.cap._kgn
    method_2756(): boolean {
        return this.field_3318;
    }

    // 854 obf: bootstrap.cap.cancel
    cancel(): void {
        this.field_3318 = true;
    }

    // 854 obf: bootstrap.cap._kgo
    method_2757(): unknown {
        return this.field_3319;
    }

    // 854 obf: bootstrap.cap._kgq
    method_2758(): number {
        return this.field_3321;
    }

    // 854 obf: bootstrap.cap._kgr
    method_2759(): number {
        return this.field_3322;
    }

    // 854 obf: bootstrap.cap._kgs
    method_2760(): number {
        return this.field_3327;
    }

    // 854 obf: bootstrap.cap._kgt
    method_2761(): unknown {
        return this.field_3320;
    }

    // 854 obf: bootstrap.cap._kgu
    method_2762(): unknown {
        return this.field_3323;
    }

    // 854 obf: bootstrap.cap._kgv
    method_2763(): unknown {
        return this.field_3324;
    }

    // 854 obf: bootstrap.cap._kgx
    method_2764(): number {
        return this.field_3325;
    }

    // 854 obf: bootstrap.cap._kgz
    method_2765(): number {
        return this.field_3326;
    }

    // 854 obf: bootstrap.cap._khb
    method_2766(): unknown {
        return this.field_3328;
    }

    // 854 obf: bootstrap.cap._khc
    method_2767(): unknown {
        return this.field_3330;
    }

    // 854 obf: bootstrap.cap._gfq
    method_2016(): number {
        return this.field_1729;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.cap
export const HookRequest = function HookRequest(
    arg0: unknown,
    arg1: number,
    arg2?: unknown,
    arg3?: unknown,
    arg4?: number,
    arg5?: number,
    arg6?: boolean,
    arg7?: unknown,
    arg8?: number | undefined,
    arg9?: number,
    arg10?: string | undefined,
    arg11?: number,
    arg12?: number,
    arg13?: number
) {
    return new HookRequestImpl(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, arg12, arg13);
};
