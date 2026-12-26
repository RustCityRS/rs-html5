import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 789 obf: bootstrap.bwp.a

// 789 obf: bootstrap.bwp
export class AutoSetupOption extends ClientOption {
    // 789 obf: bootstrap.bwp.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.bwp._pj
    override method_212(): number {
        return AutoSetupOption.LOW;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.bwp._nho
    static readonly field_748 = 5;
    // 789 obf: bootstrap.bwp._po
    static readonly HIGH = 4;
    // 789 obf: bootstrap.bwp._pn
    static readonly field_213 = 3;
    // 789 obf: bootstrap.bwp._pl
    static readonly LOW = 2;
    // 789 obf: bootstrap.bwp._cba
    static readonly field_1100 = 1;
    // 789 obf: bootstrap.bwp._nhq
    static readonly field_1101 = 0;
}
