// 831 obf: bootstrap.bxb
export type HookRequest = HookRequestImpl;
// 831 obf: bootstrap.bxb
class HookRequestImpl {
    // 831 obf: bootstrap.bxb._kie
    private readonly field_2801: boolean;
    // 831 obf: bootstrap.bxb._kig
    private field_2802: boolean;
    // 831 obf: bootstrap.bxb._kih
    private readonly field_2803: unknown;
    // 831 obf: bootstrap.bxb._kii
    private readonly field_2804: unknown;
    // 831 obf: bootstrap.bxb._kik
    readonly field_2805!: number;
    // 831 obf: bootstrap.bxb._kim
    readonly field_2806!: number;
    // 831 obf: bootstrap.bxb._kio
    private readonly field_2807: unknown;
    // 831 obf: bootstrap.bxb._kiq
    private readonly field_2808: unknown;
    // 831 obf: bootstrap.bxb._kir
    readonly field_2809!: number;
    // 831 obf: bootstrap.bxb._kit
    readonly field_2810!: number;
    // 831 obf: bootstrap.bxb._kiu
    readonly field_2811!: number;
    // 831 obf: bootstrap.bxb._kiv
    private readonly field_2812: unknown;
    // 831 obf: bootstrap.bxb._kix
    private readonly field_2813: unknown;
    // 831 obf: bootstrap.bxb._jng
    readonly field_2107: number;
    // 831 obf: bootstrap.bxb._ub
    field_2814: unknown;

    // 831 obf: bootstrap.bxb.<init>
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
    // 831 obf: bootstrap.bxb.<init>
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
        this.field_2801 = false;
        this.field_2802 = false;
        if (arg2 !== undefined && arg3 !== undefined && arg4 !== undefined && arg5 !== undefined && arg6 !== undefined) {
            this.field_2803 = arg2;
            this.field_2804 = arg3;
            this.field_2805 = arg4;
            this.field_2806 = arg5;
            this.field_2801 = arg6;
        } else if (arg2 !== undefined && arg4 !== undefined && arg5 !== undefined && arg6 !== undefined) {
            this.field_2803 = arg2;
            this.field_2804 = null;
            this.field_2805 = arg4;
            this.field_2806 = arg5;
            this.field_2801 = arg6;
        } else if (arg2 !== undefined && arg7 !== undefined && arg8 !== undefined) {
            this.field_2803 = arg2;
            this.field_2804 = null;
            this.field_2807 = arg7;
            this.field_2808 = arg8;
        } else if (arg2 !== undefined && arg12 !== undefined && arg13 !== undefined) {
            this.field_2803 = arg2;
            this.field_2809 = arg12;
            this.field_2810 = arg13;
        } else if (arg2 !== undefined && arg9 !== undefined && arg10 !== undefined) {
            this.field_2803 = arg2;
            this.field_2804 = null;
            this.field_2811 = arg9;
            this.field_2812 = arg10;
        } else if (arg2 !== undefined && arg3 !== undefined) {
            this.field_2803 = arg2;
            this.field_2804 = arg3;
        } else if (arg2 !== undefined) {
            this.field_2803 = arg2;
            this.field_2804 = null;
        }

        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('342 ');
        } else {
            this.field_2813 = arg0;
            this.field_2107 = arg1;
        }
        this.field_2814 = arg11;
    }

    // 831 obf: bootstrap.bxb._kiz
    method_2338(): unknown {
        return this.field_2813;
    }

    // 831 obf: bootstrap.bxb._kja
    method_2339(): boolean {
        return this.field_2801;
    }

    // 831 obf: bootstrap.bxb._kjc
    method_2340(): boolean {
        return this.field_2802;
    }

    // 831 obf: bootstrap.bxb.cancel
    cancel(): void {
        this.field_2802 = true;
    }

    // 831 obf: bootstrap.bxb._kjd
    method_2341(): unknown {
        return this.field_2803;
    }

    // 831 obf: bootstrap.bxb._kje
    method_2342(): number {
        return this.field_2805;
    }

    // 831 obf: bootstrap.bxb._kjg
    method_2343(): number {
        return this.field_2806;
    }

    // 831 obf: bootstrap.bxb._kjh
    method_2344(): number {
        return this.field_2811;
    }

    // 831 obf: bootstrap.bxb._kjj
    method_2345(): unknown {
        return this.field_2804;
    }

    // 831 obf: bootstrap.bxb._kjk
    method_2346(): unknown {
        return this.field_2807;
    }

    // 831 obf: bootstrap.bxb._kjl
    method_2347(): unknown {
        return this.field_2808;
    }

    // 831 obf: bootstrap.bxb._kjn
    method_2348(): number {
        return this.field_2809;
    }

    // 831 obf: bootstrap.bxb._kjo
    method_2349(): number {
        return this.field_2810;
    }

    // 831 obf: bootstrap.bxb._kjp
    method_2350(): unknown {
        return this.field_2812;
    }

    // 831 obf: bootstrap.bxb._kjr
    method_2351(): unknown {
        return this.field_2814;
    }

    // 831 obf: bootstrap.bxb._ghq
    method_2233(): number {
        return this.field_2107;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.bxb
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
