import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.bcm.a

// 858 obf: bootstrap.bcm
export class AnisotropicFilteringOption extends ClientOption {
    // 858 obf: bootstrap.bcm.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.bcm._pn
    override method_309(): number {
        return AnisotropicFilteringOption.OFF;
    }

    // 858 obf: bootstrap.bcm._pl
    override method_307(arg0?: unknown, arg1?: unknown): void {}

    // 858 obf: bootstrap.bcm._bjs
    override method_308(arg0: {
        // 858 obf: bootstrap._mfr
        getTextureAnistropicFilter: () => boolean;
    }): boolean {
        return arg0.getTextureAnistropicFilter();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.bcm._bjt
    static readonly OFF = 0;
    // 858 obf: bootstrap.bcm.ON_2X
    static readonly ON_2X = 1;
    // 858 obf: bootstrap.bcm.ON_4X
    static readonly ON_4X = 2;
    // 858 obf: bootstrap.bcm.ON_8X
    static readonly ON_8X = 3;
    // 858 obf: bootstrap.bcm.ON_16X
    static readonly ON_16X = 4;
}
