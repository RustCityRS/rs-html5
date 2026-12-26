import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.cb.a

// 858 obf: bootstrap.cb
export class VolumeOption extends ClientOption {
    // 858 obf: bootstrap.cb.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.cb._pn
    override method_309(): number {
        return Math.round(VolumeOption.ENUM_SIZE / 2);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.cb._bjt
    static readonly OFF = 0;
    // 858 obf: bootstrap.cb._bms
    static readonly ENUM_SIZE = 255;
}
