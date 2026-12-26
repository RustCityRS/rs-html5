import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 780 obf: bootstrap.bxd.a

// 780 obf: bootstrap.bxd
export class AnisotropicFilteringOption extends ClientOption {
    // 780 obf: bootstrap.bxd.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.bxd._pg
    override method_133(): number {
        return AnisotropicFilteringOption.field_264;
    }

    // 780 obf: bootstrap.bxd._oz
    override method_131(arg0?: unknown, arg1?: unknown): void {}

    // 780 obf: bootstrap.bxd._biy
    override method_132(arg0: {
        // 780 obf: bootstrap._lqy
        method_134: () => boolean;
    }): boolean {
        return arg0.method_134();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.bxd._bja
    static readonly field_264 = 0;
    // 780 obf: bootstrap.bxd.ON_2X
    static readonly ON_2X = 1;
    // 780 obf: bootstrap.bxd.ON_4X
    static readonly ON_4X = 2;
    // 780 obf: bootstrap.bxd.ON_8X
    static readonly ON_8X = 3;
    // 780 obf: bootstrap.bxd.ON_16X
    static readonly ON_16X = 4;
}
