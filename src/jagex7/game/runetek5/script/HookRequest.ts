// 822 obf: bootstrap.hq
export class HookRequest {
    // 822 obf: bootstrap.hq._kcl
    private readonly field_3394: boolean;
    // 822 obf: bootstrap.hq._kcm
    private field_3395: boolean;
    // 822 obf: bootstrap.hq._kcn
    private readonly field_3396: unknown;
    // 822 obf: bootstrap.hq._kco
    private readonly field_3397: unknown;
    // 822 obf: bootstrap.hq._kcp
    readonly field_3398!: number;
    // 822 obf: bootstrap.hq._kcr
    readonly field_3399!: number;
    // 822 obf: bootstrap.hq._kcs
    private readonly field_3400: unknown;
    // 822 obf: bootstrap.hq._kcu
    private readonly field_3401: unknown;
    // 822 obf: bootstrap.hq._kcv
    readonly field_3402!: number;
    // 822 obf: bootstrap.hq._kcx
    private readonly field_3403: unknown;
    // 822 obf: bootstrap.hq._kcy
    private readonly field_3404: unknown;
    // 822 obf: bootstrap.hq._jhm
    readonly field_1080: number;
    // 822 obf: bootstrap.hq._tg
    field_3405: unknown;

    // 822 obf: bootstrap.hq.<init>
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
        this.field_3394 = false;
        this.field_3395 = false;
        if (arg2 !== undefined && arg3 !== undefined && arg4 !== undefined && arg5 !== undefined && arg6 !== undefined) {
            this.field_3396 = arg2;
            this.field_3397 = arg3;
            this.field_3398 = arg4;
            this.field_3399 = arg5;
            this.field_3394 = arg6;
        } else if (arg2 !== undefined && arg4 !== undefined && arg5 !== undefined && arg6 !== undefined) {
            this.field_3396 = arg2;
            this.field_3397 = null;
            this.field_3398 = arg4;
            this.field_3399 = arg5;
            this.field_3394 = arg6;
        } else if (arg2 !== undefined && arg7 !== undefined && arg8 !== undefined) {
            this.field_3396 = arg2;
            this.field_3397 = null;
            this.field_3400 = arg7;
            this.field_3401 = arg8;
        } else if (arg2 !== undefined && arg9 !== undefined && arg10 !== undefined) {
            this.field_3396 = arg2;
            this.field_3397 = null;
            this.field_3402 = arg9;
            this.field_3403 = arg10;
        } else if (arg2 !== undefined && arg3 !== undefined) {
            this.field_3396 = arg2;
            this.field_3397 = arg3;
        } else if (arg2 !== undefined) {
            this.field_3396 = arg2;
            this.field_3397 = null;
        }

        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1079 ');
        } else {
            this.field_3404 = arg0;
            this.field_1080 = arg1;
        }
        this.field_3405 = arg11;
    }

    // 822 obf: bootstrap.hq._kcz
    method_3068(): unknown {
        return this.field_3404;
    }

    // 822 obf: bootstrap.hq._kda
    method_3069(): boolean {
        return this.field_3394;
    }

    // 822 obf: bootstrap.hq._kdb
    method_3070(): boolean {
        return this.field_3395;
    }

    // 822 obf: bootstrap.hq.cancel
    cancel(): void {
        this.field_3395 = true;
    }

    // 822 obf: bootstrap.hq._kdc
    method_3071(): unknown {
        return this.field_3396;
    }

    // 822 obf: bootstrap.hq._kdd
    method_3072(): number {
        return this.field_3398;
    }

    // 822 obf: bootstrap.hq._kdf
    method_3073(): number {
        return this.field_3399;
    }

    // 822 obf: bootstrap.hq._kdh
    method_3074(): number {
        return this.field_3402;
    }

    // 822 obf: bootstrap.hq._kdi
    method_3075(): unknown {
        return this.field_3397;
    }

    // 822 obf: bootstrap.hq._kdk
    method_3076(): unknown {
        return this.field_3400;
    }

    // 822 obf: bootstrap.hq._kdm
    method_3077(): unknown {
        return this.field_3401;
    }

    // 822 obf: bootstrap.hq._kdo
    method_3078(): unknown {
        return this.field_3403;
    }

    // 822 obf: bootstrap.hq._kdq
    method_3079(): unknown {
        return this.field_3405;
    }

    // 822 obf: bootstrap.hq._ggo
    method_2412(): number {
        return this.field_1080;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
