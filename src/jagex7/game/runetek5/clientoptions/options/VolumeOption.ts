import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 822 obf: bootstrap.bio.b

// 822 obf: bootstrap.bio
export class VolumeOption extends ClientOption {
    // 822 obf: bootstrap.bio.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.bio._pl
    override method_211(): number {
        return Math.round(VolumeOption.field_708 / 2);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.bio._biy
    static readonly field_526 = 0;
    // 822 obf: bootstrap.bio._bma
    static readonly field_708 = 255;
}
