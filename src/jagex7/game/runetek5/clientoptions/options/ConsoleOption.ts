import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 855 obf: bootstrap.bco.a

// 855 obf: bootstrap.bco
export class ConsoleOption extends ClientOption {
    // 855 obf: bootstrap.bco.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.bco._pq
    override method_132(): number {
        return ConsoleOption.field_1702;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.bco._wrx
    static readonly field_1701 = 0;
    // 855 obf: bootstrap.bco._wrz
    static readonly field_1702 = 1;
}
