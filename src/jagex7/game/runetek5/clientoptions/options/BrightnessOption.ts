import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 780 obf: bootstrap.bof.a

// 780 obf: bootstrap.bof
export class BrightnessOption extends ClientOption {
    // 780 obf: bootstrap.bof.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.bof._pg
    override method_133(): number {
        return BrightnessOption.field_1301;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.bof._gzp
    static readonly field_1298 = 0;
    // 780 obf: bootstrap.bof._gzr
    static readonly field_1299 = 1;
    // 780 obf: bootstrap.bof._gzs
    static readonly field_1300 = 2;
    // 780 obf: bootstrap.bof._gzt
    static readonly field_1301 = 3;
    // 780 obf: bootstrap.bof._gzv
    static readonly field_1302 = 4;
}
