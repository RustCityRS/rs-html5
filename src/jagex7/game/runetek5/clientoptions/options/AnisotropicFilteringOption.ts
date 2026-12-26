import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 831 obf: bootstrap.zq.b

// 831 obf: bootstrap.zq
export class AnisotropicFilteringOption extends ClientOption {
    // 831 obf: bootstrap.zq.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.zq._qd
    override method_143(): number {
        return AnisotropicFilteringOption.field_1103;
    }

    // 831 obf: bootstrap.zq._qb
    override method_141(arg0?: unknown, arg1?: unknown): void {}

    // 831 obf: bootstrap.zq._bjt
    override method_142(arg0: {
        // 831 obf: bootstrap._mgy
        method_438: () => boolean;
    }): boolean {
        return arg0.method_438();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.zq._bju
    static readonly field_1103 = 0;
    // 831 obf: bootstrap.zq.ON_2X
    static readonly ON_2X = 1;
    // 831 obf: bootstrap.zq.ON_4X
    static readonly ON_4X = 2;
    // 831 obf: bootstrap.zq.ON_8X
    static readonly ON_8X = 3;
    // 831 obf: bootstrap.zq.ON_16X
    static readonly ON_16X = 4;
}
