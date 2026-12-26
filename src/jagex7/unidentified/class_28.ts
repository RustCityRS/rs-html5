import { StringTools } from '../core/stringtools/StringTools';

// 854 obf: bootstrap.bkk
export class class_28 {
    // 854 obf: bootstrap.bkk._bdv
    field_59: string;
    // 854 obf: bootstrap.bkk._lma
    private readonly field_4145: string | undefined;
    // 854 obf: bootstrap.bkk._cku
    world: unknown;
    // 854 obf: bootstrap.bkk._bec
    field_60: number;
    // 854 obf: bootstrap.bkk._bea
    field_3617: string;
    // 854 obf: bootstrap.bkk.<init>
    constructor(arg0: string, arg1?: unknown, arg2?: number, arg3?: string) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1436 ');
        }
        this.field_59 = arg0;
        this.field_4145 = StringTools.method_992(this.field_59);
        this.world = arg1;
        this.field_60 = arg2;
        this.field_3617 = arg3;
    }

    // 854 obf: bootstrap.bkk._ffs
    getDisplayName(): string {
        return this.field_59;
    }

    // 854 obf: bootstrap.bkk._lmc
    method_3983(): string | undefined {
        return this.field_4145;
    }

    // 854 obf: bootstrap.bkk._fuo
    method_1450(): unknown {
        return this.world;
    }

    // 854 obf: bootstrap.bkk._lmd
    method_2821(): number {
        return this.field_60;
    }

    // 854 obf: bootstrap.bkk._lmf
    method_3579(): string {
        return this.field_3617;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
