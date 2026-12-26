import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 855 obf: bootstrap.xf.a

// 855 obf: bootstrap.xf
export class AutoSetupOption extends ClientOption {
    // 855 obf: bootstrap.xf.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.xf._pq
    override method_132(): number {
        return AutoSetupOption.LOW;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.xf._nuc
    static readonly field_828 = 5;
    // 855 obf: bootstrap.xf._pw
    static readonly HIGH = 4;
    // 855 obf: bootstrap.xf._pu
    static readonly field_84 = 3;
    // 855 obf: bootstrap.xf._ps
    static readonly LOW = 2;
    // 855 obf: bootstrap.xf._cak
    static readonly field_1883 = 1;
    // 855 obf: bootstrap.xf._nue
    static readonly field_1884 = 0;
}
