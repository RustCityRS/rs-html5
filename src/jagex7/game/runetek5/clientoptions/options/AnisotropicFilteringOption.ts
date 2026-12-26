import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 822 obf: bootstrap.td.b

// 822 obf: bootstrap.td
export class AnisotropicFilteringOption extends ClientOption {
    // 822 obf: bootstrap.td.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.td._pl
    override method_211(): number {
        return AnisotropicFilteringOption.field_526;
    }

    // 822 obf: bootstrap.td._pk
    override method_209(arg0?: unknown, arg1?: unknown): void {}

    // 822 obf: bootstrap.td._bix
    override method_210(arg0: {
        // 822 obf: bootstrap._maw
        method_161: () => boolean;
    }): boolean {
        return arg0.method_161();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.td._biy
    static readonly field_526 = 0;
    // 822 obf: bootstrap.td.ON_2X
    static readonly ON_2X = 1;
    // 822 obf: bootstrap.td.ON_4X
    static readonly ON_4X = 2;
    // 822 obf: bootstrap.td.ON_8X
    static readonly ON_8X = 3;
    // 822 obf: bootstrap.td.ON_16X
    static readonly ON_16X = 4;
}
