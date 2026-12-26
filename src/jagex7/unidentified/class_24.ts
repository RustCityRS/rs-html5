import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
// 822 obf: bootstrap.bgp.b

// 822 obf: bootstrap.bgp
export class class_24 extends ClientOption {
    // 822 obf: bootstrap.bgp.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.bgp._pl
    override method_211(): number {
        return class_24.field_527;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.bgp._biy
    static readonly field_526 = 0;
    // 822 obf: bootstrap.bgp._crw
    static readonly field_527 = 1;
}
