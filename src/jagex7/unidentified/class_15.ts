import { StringTools_ } from '../core/stringtools/StringTools';

// 780 obf: bootstrap.bdv
export class class_15 {
    // 780 obf: bootstrap.bdv._bee
    field_3144: string;
    // 780 obf: bootstrap.bdv._kyx
    private readonly field_3926: string | undefined;
    // 780 obf: bootstrap.bdv._csx
    world: unknown;
    // 780 obf: bootstrap.bdv._bek
    field_3145: number;
    // 780 obf: bootstrap.bdv._bei
    field_3781: string;
    // 780 obf: bootstrap.bdv.<init>
    constructor(arg0: string, arg1?: unknown, arg2?: number, arg3?: string) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1050 ');
        }
        this.field_3144 = arg0;
        this.field_3926 = StringTools_.method_476(this.field_3144);
        this.world = arg1;
        this.field_3145 = arg2;
        this.field_3781 = arg3;
    }

    // 780 obf: bootstrap.bdv._ift
    getDisplayName(): string {
        return this.field_3144;
    }

    // 780 obf: bootstrap.bdv._kyy
    method_3712(): string | undefined {
        return this.field_3926;
    }

    // 780 obf: bootstrap.bdv._fqu
    method_1398(): unknown {
        return this.world;
    }

    // 780 obf: bootstrap.bdv._kza
    method_2804(): number {
        return this.field_3145;
    }

    // 780 obf: bootstrap.bdv._kzc
    method_3116(): string {
        return this.field_3781;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
