import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 855 obf: bootstrap.bdz.b

// 855 obf: bootstrap.bdz
export class RemoveRoofsOption extends ClientOption {
    // 855 obf: bootstrap.bdz.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.bdz._pq
    override method_132(): number {
        return RemoveRoofsOption.field_1901;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.bdz._oqq
    static readonly field_1899 = 0;
    // 855 obf: bootstrap.bdz._oqs
    static readonly field_1900 = 1;
    // 855 obf: bootstrap.bdz._oqu
    static readonly field_1901 = 2;
}
