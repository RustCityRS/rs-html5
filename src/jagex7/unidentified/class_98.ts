import { StringTools } from '../core/stringtools/StringTools';

// 783 obf: bootstrap.cak
export class class_98 {
    // 783 obf: bootstrap.cak._bdv
    field_2586: string;
    // 783 obf: bootstrap.cak._kyi
    private readonly field_3990: string | undefined;
    // 783 obf: bootstrap.cak._csr
    world: unknown;
    // 783 obf: bootstrap.cak._bea
    field_3265: number;
    // 783 obf: bootstrap.cak._bdz
    field_3784: string;
    // 783 obf: bootstrap.cak.<init>
    constructor(arg0: string, arg1?: unknown, arg2?: number, arg3?: string) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1327 ');
        }
        this.field_2586 = arg0;
        this.field_3990 = StringTools.method_412(this.field_2586);
        this.world = arg1;
        this.field_3265 = arg2;
        this.field_3784 = arg3;
    }

    // 783 obf: bootstrap.cak._ifb
    getDisplayName(): string {
        return this.field_2586;
    }

    // 783 obf: bootstrap.cak._kyj
    method_3814(): string | undefined {
        return this.field_3990;
    }

    // 783 obf: bootstrap.cak._fqo
    method_1632(): unknown {
        return this.world;
    }

    // 783 obf: bootstrap.cak._kyk
    method_2908(): number {
        return this.field_3265;
    }

    // 783 obf: bootstrap.cak._kyl
    method_3815(): string {
        return this.field_3784;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
