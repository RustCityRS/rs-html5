import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 855 obf: bootstrap.bli.a

// 855 obf: bootstrap.bli
export class AnisotropicFilteringOption extends ClientOption {
    // 855 obf: bootstrap.bli.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.bli._pq
    override method_132(): number {
        return AnisotropicFilteringOption.field_838;
    }

    // 855 obf: bootstrap.bli._po
    override method_130(arg0?: unknown, arg1?: unknown): void {}

    // 855 obf: bootstrap.bli._bim
    override method_131(arg0: {
        // 855 obf: bootstrap._mgd
        method_97: () => boolean;
    }): boolean {
        return arg0.method_97();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.bli._bio
    static readonly field_838 = 0;
    // 855 obf: bootstrap.bli.ON_2X
    static readonly ON_2X = 1;
    // 855 obf: bootstrap.bli.ON_4X
    static readonly ON_4X = 2;
    // 855 obf: bootstrap.bli.ON_8X
    static readonly ON_8X = 3;
    // 855 obf: bootstrap.bli.ON_16X
    static readonly ON_16X = 4;
}
