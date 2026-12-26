// 780 obf: bootstrap.bzs
export class HookRequest {
    // 780 obf: bootstrap.bzs._juu
    private readonly field_2981: boolean;
    // 780 obf: bootstrap.bzs._juw
    private field_2982: boolean;
    // 780 obf: bootstrap.bzs._juy
    private readonly field_2983: unknown;
    // 780 obf: bootstrap.bzs._juz
    private readonly field_2984: unknown;
    // 780 obf: bootstrap.bzs._jva
    readonly field_2985!: number;
    // 780 obf: bootstrap.bzs._jvb
    readonly field_2986!: number;
    // 780 obf: bootstrap.bzs._jvc
    private readonly field_2987: unknown;
    // 780 obf: bootstrap.bzs._jvd
    private readonly field_2988: unknown;
    // 780 obf: bootstrap.bzs._jve
    readonly field_2989!: number;
    // 780 obf: bootstrap.bzs._jvf
    private readonly field_2990: unknown;
    // 780 obf: bootstrap.bzs._jvh
    private readonly field_2991: unknown;
    // 780 obf: bootstrap.bzs._jao
    readonly field_2578: number;
    // 780 obf: bootstrap.bzs._td
    field_2992: unknown;

    // 780 obf: bootstrap.bzs.<init>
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
        this.field_2981 = false;
        this.field_2982 = false;
        if (arg2 !== undefined && arg3 !== undefined && arg4 !== undefined && arg5 !== undefined && arg6 !== undefined) {
            this.field_2983 = arg2;
            this.field_2984 = arg3;
            this.field_2985 = arg4;
            this.field_2986 = arg5;
            this.field_2981 = arg6;
        } else if (arg2 !== undefined && arg4 !== undefined && arg5 !== undefined && arg6 !== undefined) {
            this.field_2983 = arg2;
            this.field_2984 = null;
            this.field_2985 = arg4;
            this.field_2986 = arg5;
            this.field_2981 = arg6;
        } else if (arg2 !== undefined && arg7 !== undefined && arg8 !== undefined) {
            this.field_2983 = arg2;
            this.field_2984 = null;
            this.field_2987 = arg7;
            this.field_2988 = arg8;
        } else if (arg2 !== undefined && arg9 !== undefined && arg10 !== undefined) {
            this.field_2983 = arg2;
            this.field_2984 = null;
            this.field_2989 = arg9;
            this.field_2990 = arg10;
        } else if (arg2 !== undefined && arg3 !== undefined) {
            this.field_2983 = arg2;
            this.field_2984 = arg3;
        } else if (arg2 !== undefined) {
            this.field_2983 = arg2;
            this.field_2984 = null;
        }

        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('956 ');
        } else {
            this.field_2991 = arg0;
            this.field_2578 = arg1;
        }
        this.field_2992 = arg11;
    }

    // 780 obf: bootstrap.bzs._jvj
    method_2486(): unknown {
        return this.field_2991;
    }

    // 780 obf: bootstrap.bzs._jvl
    method_2487(): boolean {
        return this.field_2981;
    }

    // 780 obf: bootstrap.bzs._jvn
    method_2488(): boolean {
        return this.field_2982;
    }

    // 780 obf: bootstrap.bzs.cancel
    cancel(): void {
        this.field_2982 = true;
    }

    // 780 obf: bootstrap.bzs._jvp
    method_2489(): unknown {
        return this.field_2983;
    }

    // 780 obf: bootstrap.bzs._jvq
    method_2490(): number {
        return this.field_2985;
    }

    // 780 obf: bootstrap.bzs._jvr
    method_2491(): number {
        return this.field_2986;
    }

    // 780 obf: bootstrap.bzs._jvs
    method_2492(): number {
        return this.field_2989;
    }

    // 780 obf: bootstrap.bzs._jvt
    method_2493(): unknown {
        return this.field_2984;
    }

    // 780 obf: bootstrap.bzs._jvu
    method_2494(): unknown {
        return this.field_2987;
    }

    // 780 obf: bootstrap.bzs._jvv
    method_2495(): unknown {
        return this.field_2988;
    }

    // 780 obf: bootstrap.bzs._jvx
    method_2496(): unknown {
        return this.field_2990;
    }

    // 780 obf: bootstrap.bzs._jvy
    method_2497(): unknown {
        return this.field_2992;
    }

    // 780 obf: bootstrap.bzs._gap
    method_1489(): number {
        return this.field_2578;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
