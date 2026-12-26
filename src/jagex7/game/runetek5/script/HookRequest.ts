// 789 obf: bootstrap.bfp
export class HookRequest {
    // 789 obf: bootstrap.bfp._jxu
    private readonly field_3528: boolean;
    // 789 obf: bootstrap.bfp._jxw
    private field_3529: boolean;
    // 789 obf: bootstrap.bfp._jxx
    private readonly field_3530: unknown;
    // 789 obf: bootstrap.bfp._jxz
    private readonly field_3531: unknown;
    // 789 obf: bootstrap.bfp._jya
    readonly field_3532!: number;
    // 789 obf: bootstrap.bfp._jyb
    readonly field_3533!: number;
    // 789 obf: bootstrap.bfp._jyc
    private readonly field_3534: unknown;
    // 789 obf: bootstrap.bfp._jyd
    private readonly field_3535: unknown;
    // 789 obf: bootstrap.bfp._jye
    readonly field_3536!: number;
    // 789 obf: bootstrap.bfp._jyg
    private readonly field_3537: unknown;
    // 789 obf: bootstrap.bfp._jyh
    private readonly field_3538: unknown;
    // 789 obf: bootstrap.bfp._jcg
    readonly field_1493: number;
    // 789 obf: bootstrap.bfp._sy
    field_3539: unknown;

    // 789 obf: bootstrap.bfp.<init>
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
        this.field_3528 = false;
        this.field_3529 = false;
        if (arg2 !== undefined && arg3 !== undefined && arg4 !== undefined && arg5 !== undefined && arg6 !== undefined) {
            this.field_3530 = arg2;
            this.field_3531 = arg3;
            this.field_3532 = arg4;
            this.field_3533 = arg5;
            this.field_3528 = arg6;
        } else if (arg2 !== undefined && arg4 !== undefined && arg5 !== undefined && arg6 !== undefined) {
            this.field_3530 = arg2;
            this.field_3531 = null;
            this.field_3532 = arg4;
            this.field_3533 = arg5;
            this.field_3528 = arg6;
        } else if (arg2 !== undefined && arg7 !== undefined && arg8 !== undefined) {
            this.field_3530 = arg2;
            this.field_3531 = null;
            this.field_3534 = arg7;
            this.field_3535 = arg8;
        } else if (arg2 !== undefined && arg9 !== undefined && arg10 !== undefined) {
            this.field_3530 = arg2;
            this.field_3531 = null;
            this.field_3536 = arg9;
            this.field_3537 = arg10;
        } else if (arg2 !== undefined && arg3 !== undefined) {
            this.field_3530 = arg2;
            this.field_3531 = arg3;
        } else if (arg2 !== undefined) {
            this.field_3530 = arg2;
            this.field_3531 = null;
        }

        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('771 ');
        } else {
            this.field_3538 = arg0;
            this.field_1493 = arg1;
        }
        this.field_3539 = arg11;
    }

    // 789 obf: bootstrap.bfp._jyi
    method_3176(): unknown {
        return this.field_3538;
    }

    // 789 obf: bootstrap.bfp._jyk
    method_3177(): boolean {
        return this.field_3528;
    }

    // 789 obf: bootstrap.bfp._jym
    method_3178(): boolean {
        return this.field_3529;
    }

    // 789 obf: bootstrap.bfp.cancel
    cancel(): void {
        this.field_3529 = true;
    }

    // 789 obf: bootstrap.bfp._jyn
    method_3179(): unknown {
        return this.field_3530;
    }

    // 789 obf: bootstrap.bfp._jyp
    method_3180(): number {
        return this.field_3532;
    }

    // 789 obf: bootstrap.bfp._jyq
    method_3181(): number {
        return this.field_3533;
    }

    // 789 obf: bootstrap.bfp._jys
    method_3182(): number {
        return this.field_3536;
    }

    // 789 obf: bootstrap.bfp._jyt
    method_3183(): unknown {
        return this.field_3531;
    }

    // 789 obf: bootstrap.bfp._jyu
    method_3184(): unknown {
        return this.field_3534;
    }

    // 789 obf: bootstrap.bfp._jyv
    method_3185(): unknown {
        return this.field_3535;
    }

    // 789 obf: bootstrap.bfp._jyx
    method_3186(): unknown {
        return this.field_3537;
    }

    // 789 obf: bootstrap.bfp._jyz
    method_3187(): unknown {
        return this.field_3539;
    }

    // 789 obf: bootstrap.bfp._gdz
    method_2285(): number {
        return this.field_1493;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
