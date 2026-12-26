// 858 obf: bootstrap.gd
export type HookRequest = HookRequestImpl;
// 858 obf: bootstrap.gd
class HookRequestImpl {
    // 858 obf: bootstrap.gd._kgh
    private readonly field_1901: boolean;
    // 858 obf: bootstrap.gd._kgi
    private field_1902: boolean;
    // 858 obf: bootstrap.gd._kgk
    private readonly field_1903: unknown;
    // 858 obf: bootstrap.gd._kgl
    private readonly field_1904: unknown;
    // 858 obf: bootstrap.gd._kgm
    readonly field_1905!: number;
    // 858 obf: bootstrap.gd._kgn
    readonly field_1906!: number;
    // 858 obf: bootstrap.gd._kgp
    private readonly field_1907: unknown;
    // 858 obf: bootstrap.gd._kgr
    private readonly field_1908: unknown;
    // 858 obf: bootstrap.gd._kgs
    readonly field_1909!: number;
    // 858 obf: bootstrap.gd._kgu
    readonly field_1910!: number;
    // 858 obf: bootstrap.gd._kgw
    readonly field_1911!: number;
    // 858 obf: bootstrap.gd._kgy
    private readonly field_1912: unknown;
    // 858 obf: bootstrap.gd._kgz
    private readonly field_1913: unknown;
    // 858 obf: bootstrap.gd._jlg
    readonly field_1149: number;
    // 858 obf: bootstrap.gd._tq
    field_1914: unknown;

    // 858 obf: bootstrap.gd.<init>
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
        this.field_1901 = false;
        this.field_1902 = false;
        if (arg2 !== undefined && arg3 !== undefined && arg4 !== undefined && arg5 !== undefined && arg6 !== undefined) {
            this.field_1903 = arg2;
            this.field_1904 = arg3;
            this.field_1905 = arg4;
            this.field_1906 = arg5;
            this.field_1901 = arg6;
        } else if (arg2 !== undefined && arg4 !== undefined && arg5 !== undefined && arg6 !== undefined) {
            this.field_1903 = arg2;
            this.field_1904 = null;
            this.field_1905 = arg4;
            this.field_1906 = arg5;
            this.field_1901 = arg6;
        } else if (arg2 !== undefined && arg7 !== undefined && arg8 !== undefined) {
            this.field_1903 = arg2;
            this.field_1904 = null;
            this.field_1907 = arg7;
            this.field_1908 = arg8;
        } else if (arg2 !== undefined && arg12 !== undefined && arg13 !== undefined) {
            this.field_1903 = arg2;
            this.field_1909 = arg12;
            this.field_1910 = arg13;
        } else if (arg2 !== undefined && arg9 !== undefined && arg10 !== undefined) {
            this.field_1903 = arg2;
            this.field_1904 = null;
            this.field_1911 = arg9;
            this.field_1912 = arg10;
        } else if (arg2 !== undefined && arg3 !== undefined) {
            this.field_1903 = arg2;
            this.field_1904 = arg3;
        } else if (arg2 !== undefined) {
            this.field_1903 = arg2;
            this.field_1904 = null;
        }

        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1207 ');
        } else {
            this.field_1913 = arg0;
            this.field_1149 = arg1;
        }
        this.field_1914 = arg11;
    }

    // 858 obf: bootstrap.gd._kha
    method_2196(): unknown {
        return this.field_1913;
    }

    // 858 obf: bootstrap.gd._khb
    method_2197(): boolean {
        return this.field_1901;
    }

    // 858 obf: bootstrap.gd._khc
    method_2198(): boolean {
        return this.field_1902;
    }

    // 858 obf: bootstrap.gd.cancel
    cancel(): void {
        this.field_1902 = true;
    }

    // 858 obf: bootstrap.gd._khe
    method_2199(): unknown {
        return this.field_1903;
    }

    // 858 obf: bootstrap.gd._khf
    method_2200(): number {
        return this.field_1905;
    }

    // 858 obf: bootstrap.gd._khg
    method_2201(): number {
        return this.field_1906;
    }

    // 858 obf: bootstrap.gd._khh
    method_2202(): number {
        return this.field_1911;
    }

    // 858 obf: bootstrap.gd._khj
    method_2203(): unknown {
        return this.field_1904;
    }

    // 858 obf: bootstrap.gd._khl
    method_2204(): unknown {
        return this.field_1907;
    }

    // 858 obf: bootstrap.gd._khm
    method_2205(): unknown {
        return this.field_1908;
    }

    // 858 obf: bootstrap.gd._khn
    method_2206(): number {
        return this.field_1909;
    }

    // 858 obf: bootstrap.gd._khp
    method_2207(): number {
        return this.field_1910;
    }

    // 858 obf: bootstrap.gd._khq
    method_2208(): unknown {
        return this.field_1912;
    }

    // 858 obf: bootstrap.gd._khr
    method_2209(): unknown {
        return this.field_1914;
    }

    // 858 obf: bootstrap.gd._gek
    method_1499(): number {
        return this.field_1149;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.gd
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
