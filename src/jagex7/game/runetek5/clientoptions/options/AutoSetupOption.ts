import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 822 obf: bootstrap.qd.b

// 822 obf: bootstrap.qd
export class AutoSetupOption extends ClientOption {
    // 822 obf: bootstrap.qd.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.qd._pl
    override method_211(): number {
        return AutoSetupOption.LOW;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.qd._npg
    static readonly field_557 = 5;
    // 822 obf: bootstrap.qd._pq
    static readonly HIGH = 4;
    // 822 obf: bootstrap.qd._po
    static readonly field_206 = 3;
    // 822 obf: bootstrap.qd._pn
    static readonly LOW = 2;
    // 822 obf: bootstrap.qd._cax
    static readonly field_1024 = 1;
    // 822 obf: bootstrap.qd._npi
    static readonly field_1025 = 0;
}
