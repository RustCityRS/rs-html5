import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 855 obf: bootstrap.na.a

// 855 obf: bootstrap.na
export class BrightnessOption extends ClientOption {
    // 855 obf: bootstrap.na.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.na._pq
    override method_132(): number {
        return BrightnessOption.field_1871;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.na._hgc
    static readonly field_1868 = 0;
    // 855 obf: bootstrap.na._hge
    static readonly field_1869 = 1;
    // 855 obf: bootstrap.na._hgf
    static readonly field_1870 = 2;
    // 855 obf: bootstrap.na._hgh
    static readonly field_1871 = 3;
    // 855 obf: bootstrap.na._hgj
    static readonly field_1872 = 4;
}
