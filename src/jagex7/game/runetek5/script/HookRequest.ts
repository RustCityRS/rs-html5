// 855 obf: bootstrap.bog
export type HookRequest = HookRequestImpl;
// 855 obf: bootstrap.bog
class HookRequestImpl {
    // 855 obf: bootstrap.bog._kge
    private readonly field_1602: boolean;
    // 855 obf: bootstrap.bog._kgg
    private field_1603: boolean;
    // 855 obf: bootstrap.bog._kgh
    private readonly field_1604: unknown;
    // 855 obf: bootstrap.bog._kgj
    private readonly field_1605: unknown;
    // 855 obf: bootstrap.bog._kgk
    readonly field_1606!: number;
    // 855 obf: bootstrap.bog._kgl
    readonly field_1607!: number;
    // 855 obf: bootstrap.bog._kgm
    private readonly field_1608: unknown;
    // 855 obf: bootstrap.bog._kgn
    private readonly field_1609: unknown;
    // 855 obf: bootstrap.bog._kgo
    readonly field_1610!: number;
    // 855 obf: bootstrap.bog._kgp
    readonly field_1611!: number;
    // 855 obf: bootstrap.bog._kgr
    readonly field_1612!: number;
    // 855 obf: bootstrap.bog._kgs
    private readonly field_1613: unknown;
    // 855 obf: bootstrap.bog._kgu
    private readonly field_1614: unknown;
    // 855 obf: bootstrap.bog._jkw
    readonly field_1615: number;
    // 855 obf: bootstrap.bog._tq
    field_1616: unknown;

    // 855 obf: bootstrap.bog.<init>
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
        this.field_1602 = false;
        this.field_1603 = false;
        if (arg2 !== undefined && arg3 !== undefined && arg4 !== undefined && arg5 !== undefined && arg6 !== undefined) {
            this.field_1604 = arg2;
            this.field_1605 = arg3;
            this.field_1606 = arg4;
            this.field_1607 = arg5;
            this.field_1602 = arg6;
        } else if (arg2 !== undefined && arg4 !== undefined && arg5 !== undefined && arg6 !== undefined) {
            this.field_1604 = arg2;
            this.field_1605 = null;
            this.field_1606 = arg4;
            this.field_1607 = arg5;
            this.field_1602 = arg6;
        } else if (arg2 !== undefined && arg7 !== undefined && arg8 !== undefined) {
            this.field_1604 = arg2;
            this.field_1605 = null;
            this.field_1608 = arg7;
            this.field_1609 = arg8;
        } else if (arg2 !== undefined && arg12 !== undefined && arg13 !== undefined) {
            this.field_1604 = arg2;
            this.field_1610 = arg12;
            this.field_1611 = arg13;
        } else if (arg2 !== undefined && arg9 !== undefined && arg10 !== undefined) {
            this.field_1604 = arg2;
            this.field_1605 = null;
            this.field_1612 = arg9;
            this.field_1613 = arg10;
        } else if (arg2 !== undefined && arg3 !== undefined) {
            this.field_1604 = arg2;
            this.field_1605 = arg3;
        } else if (arg2 !== undefined) {
            this.field_1604 = arg2;
            this.field_1605 = null;
        }

        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1134 ');
        } else {
            this.field_1614 = arg0;
            this.field_1615 = arg1;
        }
        this.field_1616 = arg11;
    }

    // 855 obf: bootstrap.bog._kgv
    method_1231(): unknown {
        return this.field_1614;
    }

    // 855 obf: bootstrap.bog._kgw
    method_1232(): boolean {
        return this.field_1602;
    }

    // 855 obf: bootstrap.bog._kgy
    method_1233(): boolean {
        return this.field_1603;
    }

    // 855 obf: bootstrap.bog.cancel
    cancel(): void {
        this.field_1603 = true;
    }

    // 855 obf: bootstrap.bog._kgz
    method_1234(): unknown {
        return this.field_1604;
    }

    // 855 obf: bootstrap.bog._khb
    method_1235(): number {
        return this.field_1606;
    }

    // 855 obf: bootstrap.bog._khc
    method_1236(): number {
        return this.field_1607;
    }

    // 855 obf: bootstrap.bog._khe
    method_1237(): number {
        return this.field_1612;
    }

    // 855 obf: bootstrap.bog._khf
    method_1238(): unknown {
        return this.field_1605;
    }

    // 855 obf: bootstrap.bog._khh
    method_1239(): unknown {
        return this.field_1608;
    }

    // 855 obf: bootstrap.bog._khj
    method_1240(): unknown {
        return this.field_1609;
    }

    // 855 obf: bootstrap.bog._khl
    method_1241(): number {
        return this.field_1610;
    }

    // 855 obf: bootstrap.bog._khm
    method_1242(): number {
        return this.field_1611;
    }

    // 855 obf: bootstrap.bog._kho
    method_1243(): unknown {
        return this.field_1613;
    }

    // 855 obf: bootstrap.bog._khp
    method_1244(): unknown {
        return this.field_1616;
    }

    // 855 obf: bootstrap.bog._gfi
    method_1245(): number {
        return this.field_1615;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.bog
export const HookRequest = function HookRequest(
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
    arg11?: unknown,
    arg12?: number,
    arg13?: number
) {
    return new HookRequestImpl(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, arg12, arg13);
};
