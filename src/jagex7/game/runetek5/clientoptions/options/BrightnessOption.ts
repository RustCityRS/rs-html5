import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.bop.a

// 858 obf: bootstrap.bop
export class BrightnessOption extends ClientOption {
    // 858 obf: bootstrap.bop.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.bop._pn
    override method_309(): number {
        return BrightnessOption.field_1049;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.bop._hfc
    static readonly field_1046 = 0;
    // 858 obf: bootstrap.bop._hfd
    static readonly field_1047 = 1;
    // 858 obf: bootstrap.bop._hff
    static readonly field_1048 = 2;
    // 858 obf: bootstrap.bop._hfh
    static readonly field_1049 = 3;
    // 858 obf: bootstrap.bop._hfi
    static readonly field_1050 = 4;
}
