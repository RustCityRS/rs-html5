import { StringTools } from '../core/stringtools/StringTools';

// 831 obf: bootstrap.nj
export class class_105 {
    // 831 obf: bootstrap.nj._bep
    field_2258: string;
    // 831 obf: bootstrap.nj._lne
    private readonly field_4237: string | undefined;
    // 831 obf: bootstrap.nj._cut
    world: unknown;
    // 831 obf: bootstrap.nj._bew
    field_3060: number;
    // 831 obf: bootstrap.nj._beu
    field_3610: string;
    // 831 obf: bootstrap.nj.<init>
    constructor(arg0: string, arg1?: unknown, arg2?: number, arg3?: string) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('435 ');
        }
        this.field_2258 = arg0;
        this.field_4237 = StringTools.method_45(this.field_2258);
        this.world = arg1;
        this.field_3060 = arg2;
        this.field_3610 = arg3;
    }

    // 831 obf: bootstrap.nj._fiv
    getDisplayName(): string {
        return this.field_2258;
    }

    // 831 obf: bootstrap.nj._lnf
    method_3961(): string | undefined {
        return this.field_4237;
    }

    // 831 obf: bootstrap.nj._fxh
    method_1641(): unknown {
        return this.world;
    }

    // 831 obf: bootstrap.nj._lng
    method_2600(): number {
        return this.field_3060;
    }

    // 831 obf: bootstrap.nj._lnh
    method_3629(): string {
        return this.field_3610;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
