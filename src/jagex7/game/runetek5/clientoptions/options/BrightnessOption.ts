import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 831 obf: bootstrap.bvz.b

// 831 obf: bootstrap.bvz
export class BrightnessOption extends ClientOption {
    // 831 obf: bootstrap.bvz.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.bvz._qd
    override method_143(): number {
        return BrightnessOption.field_1876;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.bvz._hhm
    static readonly field_1873 = 0;
    // 831 obf: bootstrap.bvz._hho
    static readonly field_1874 = 1;
    // 831 obf: bootstrap.bvz._hhq
    static readonly field_1875 = 2;
    // 831 obf: bootstrap.bvz._hhs
    static readonly field_1876 = 3;
    // 831 obf: bootstrap.bvz._hhu
    static readonly field_1877 = 4;
}
