import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 822 obf: bootstrap.bxz.b

// 822 obf: bootstrap.bxz
export class BrightnessOption extends ClientOption {
    // 822 obf: bootstrap.bxz.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.bxz._pl
    override method_211(): number {
        return BrightnessOption.field_401;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.bxz._hfk
    static readonly field_398 = 0;
    // 822 obf: bootstrap.bxz._hfl
    static readonly field_399 = 1;
    // 822 obf: bootstrap.bxz._hfm
    static readonly field_400 = 2;
    // 822 obf: bootstrap.bxz._hfn
    static readonly field_401 = 3;
    // 822 obf: bootstrap.bxz._hfp
    static readonly field_402 = 4;
}
