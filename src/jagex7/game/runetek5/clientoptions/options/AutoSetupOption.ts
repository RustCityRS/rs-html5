import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.dc.a

// 858 obf: bootstrap.dc
export class AutoSetupOption extends ClientOption {
    // 858 obf: bootstrap.dc.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.dc._pn
    override method_309(): number {
        return AutoSetupOption.LOW;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.dc._nua
    static readonly ULTRA$1 = 5;
    // 858 obf: bootstrap.dc._pu
    static readonly HIGH = 4;
    // 858 obf: bootstrap.dc._ps
    static readonly MEDIUM = 3;
    // 858 obf: bootstrap.dc._pq
    static readonly LOW = 2;
    // 858 obf: bootstrap.dc._cbu
    static readonly MIN = 1;
    // 858 obf: bootstrap.dc._nub
    static readonly field_947 = 0;
}
