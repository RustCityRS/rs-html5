import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 854 obf: bootstrap.byo.b

// 854 obf: bootstrap.byo
export class AnisotropicFilteringOption extends ClientOption {
    // 854 obf: bootstrap.byo.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.byo._qa
    override method_530(): number {
        return AnisotropicFilteringOption.field_568;
    }

    // 854 obf: bootstrap.byo._pv
    override method_528(arg0?: unknown, arg1?: unknown): void {}

    // 854 obf: bootstrap.byo._bix
    override method_529(arg0: {
        // 854 obf: bootstrap._mfs
        method_308: () => boolean;
    }): boolean {
        return arg0.method_308();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.byo._biy
    static readonly field_568 = 0;
    // 854 obf: bootstrap.byo.ON_2X
    static readonly ON_2X = 1;
    // 854 obf: bootstrap.byo.ON_4X
    static readonly ON_4X = 2;
    // 854 obf: bootstrap.byo.ON_8X
    static readonly ON_8X = 3;
    // 854 obf: bootstrap.byo.ON_16X
    static readonly ON_16X = 4;
}
