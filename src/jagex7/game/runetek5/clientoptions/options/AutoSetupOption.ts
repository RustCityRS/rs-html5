import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 831 obf: bootstrap.blc.b

// 831 obf: bootstrap.blc
export class AutoSetupOption extends ClientOption {
    // 831 obf: bootstrap.blc.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.blc._qd
    override method_143(): number {
        return AutoSetupOption.LOW;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.blc._nux
    static readonly field_1114 = 5;
    // 831 obf: bootstrap.blc._qg
    static readonly HIGH = 4;
    // 831 obf: bootstrap.blc._qf
    static readonly field_891 = 3;
    // 831 obf: bootstrap.blc._qe
    static readonly LOW = 2;
    // 831 obf: bootstrap.blc._cbw
    static readonly field_1624 = 1;
    // 831 obf: bootstrap.blc._nuy
    static readonly field_1850 = 0;
}
