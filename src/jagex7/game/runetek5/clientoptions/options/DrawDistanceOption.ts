import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 822 obf: bootstrap.ze.a

// 822 obf: bootstrap.ze
export class DrawDistanceOption extends ClientOption {
    // 822 obf: bootstrap.ze.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.ze._pl
    override method_211(): number {
        return DrawDistanceOption.field_1024;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.ze._cax
    static readonly field_1024 = 0;
    // 822 obf: bootstrap.ze._pn
    static readonly LOW = 1;
    // 822 obf: bootstrap.ze._po
    static readonly field_206 = 2;
    // 822 obf: bootstrap.ze._pq
    static readonly HIGH = 3;
    // 822 obf: bootstrap.ze._cav
    static readonly field_395 = 4;
}
