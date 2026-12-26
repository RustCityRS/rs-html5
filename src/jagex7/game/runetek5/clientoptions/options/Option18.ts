import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 855 obf: bootstrap.bia.b

// 855 obf: bootstrap.bia
export class Option18 extends ClientOption {
    // 855 obf: bootstrap.bia.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.bia._pq
    override method_132(): number {
        return Option18.field_838;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.bia._bio
    static readonly field_838 = 0;
    // 855 obf: bootstrap.bia._crm
    static readonly field_1687 = 1;
}
