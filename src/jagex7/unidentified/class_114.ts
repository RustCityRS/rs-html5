import { StringTools } from '../core/stringtools/StringTools';

// 789 obf: bootstrap.bzh
export class class_114 {
    // 789 obf: bootstrap.bzh._bdm
    field_1709: string;
    // 789 obf: bootstrap.bzh._lcr
    private readonly field_4050: string | undefined;
    // 789 obf: bootstrap.bzh._ctl
    world: unknown;
    // 789 obf: bootstrap.bzh._bds
    field_2727: number;
    // 789 obf: bootstrap.bzh._bdq
    field_4051: string;
    // 789 obf: bootstrap.bzh.<init>
    constructor(arg0: string, arg1?: unknown, arg2?: number, arg3?: string) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('865 ');
        }
        this.field_1709 = arg0;
        this.field_4050 = StringTools.method_1138(this.field_1709);
        this.world = arg1;
        this.field_2727 = arg2;
        this.field_4051 = arg3;
    }

    // 789 obf: bootstrap.bzh._ihc
    getDisplayName(): string {
        return this.field_1709;
    }

    // 789 obf: bootstrap.bzh._lct
    method_3786(): string | undefined {
        return this.field_4050;
    }

    // 789 obf: bootstrap.bzh._ftb
    method_1397(): unknown {
        return this.world;
    }

    // 789 obf: bootstrap.bzh._lcv
    method_2323(): number {
        return this.field_2727;
    }

    // 789 obf: bootstrap.bzh._lcw
    method_3787(): string {
        return this.field_4051;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
