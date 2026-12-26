import { StringTools } from '../core/stringtools/StringTools';

// 855 obf: bootstrap.mw
export class class_96 {
    // 855 obf: bootstrap.mw._bds
    field_2734: string;
    // 855 obf: bootstrap.mw._lmg
    private readonly field_4217: string | undefined;
    // 855 obf: bootstrap.mw._ckf
    world: unknown;
    // 855 obf: bootstrap.mw._bdx
    field_2751: number;
    // 855 obf: bootstrap.mw._bdv
    field_2750: string;
    // 855 obf: bootstrap.mw.<init>
    constructor(arg0: string, arg1?: unknown, arg2?: number, arg3?: string) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1227 ');
        }
        this.field_2734 = arg0;
        this.field_4217 = StringTools.method_1515(this.field_2734);
        this.world = arg1;
        this.field_2751 = arg2;
        this.field_2750 = arg3;
    }

    // 855 obf: bootstrap.mw._ffa
    getDisplayName(): string {
        return this.field_2734;
    }

    // 855 obf: bootstrap.mw._lmi
    method_4012(): string | undefined {
        return this.field_4217;
    }

    // 855 obf: bootstrap.mw._fut
    method_1814(): unknown {
        return this.world;
    }

    // 855 obf: bootstrap.mw._lmj
    method_3503(): number {
        return this.field_2751;
    }

    // 855 obf: bootstrap.mw._lmk
    method_3676(): string {
        return this.field_2750;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
