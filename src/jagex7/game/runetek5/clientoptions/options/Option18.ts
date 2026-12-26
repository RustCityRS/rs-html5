import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.bdx.a

// 858 obf: bootstrap.bdx
export class Option18 extends ClientOption {
    // 858 obf: bootstrap.bdx.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.bdx._pn
    override method_309(): number {
        return Option18.OFF;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.bdx._bjt
    static readonly OFF = 0;
    // 858 obf: bootstrap.bdx._csk
    static readonly field_957 = 1;
}
