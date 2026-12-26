import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 780 obf: bootstrap.hv.a

// 780 obf: bootstrap.hv
export class AutoSetupOption extends ClientOption {
    // 780 obf: bootstrap.hv.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.hv._pg
    override method_133(): number {
        return AutoSetupOption.LOW;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.hv._nau
    static readonly field_870 = 5;
    // 780 obf: bootstrap.hv._po
    static readonly HIGH = 4;
    // 780 obf: bootstrap.hv._pk
    static readonly field_538 = 3;
    // 780 obf: bootstrap.hv._pi
    static readonly LOW = 2;
    // 780 obf: bootstrap.hv._cav
    static readonly field_539 = 1;
    // 780 obf: bootstrap.hv._nav
    static readonly field_1297 = 0;
}
