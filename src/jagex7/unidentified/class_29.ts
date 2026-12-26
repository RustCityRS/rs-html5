import { StringTools } from '../core/stringtools/StringTools';

// 822 obf: bootstrap.bjx
export class class_29 {
    // 822 obf: bootstrap.bjx._beb
    field_1656: string;
    // 822 obf: bootstrap.bjx._lhe
    private readonly field_3640: string | undefined;
    // 822 obf: bootstrap.bjx._cue
    world: unknown;
    // 822 obf: bootstrap.bjx._bei
    field_2855: number;
    // 822 obf: bootstrap.bjx._beg
    field_3463: string;
    // 822 obf: bootstrap.bjx.<init>
    constructor(arg0: string, arg1?: unknown, arg2?: number, arg3?: string) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1172 ');
        }
        this.field_1656 = arg0;
        this.field_3640 = StringTools.method_1429(this.field_1656);
        this.world = arg1;
        this.field_2855 = arg2;
        this.field_3463 = arg3;
    }

    // 822 obf: bootstrap.bjx._fif
    getDisplayName(): string {
        return this.field_1656;
    }

    // 822 obf: bootstrap.bjx._lhf
    method_3508(): string | undefined {
        return this.field_3640;
    }

    // 822 obf: bootstrap.bjx._fwk
    method_1634(): unknown {
        return this.world;
    }

    // 822 obf: bootstrap.bjx._lhg
    method_2191(): number {
        return this.field_2855;
    }

    // 822 obf: bootstrap.bjx._lhh
    method_3509(): string {
        return this.field_3463;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
