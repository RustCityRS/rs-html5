import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 854 obf: bootstrap.bpr.b

// 854 obf: bootstrap.bpr
export class VolumeOption extends ClientOption {
    // 854 obf: bootstrap.bpr.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.bpr._qa
    override method_530(): number {
        return Math.round(VolumeOption.field_909 / 2);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.bpr._biy
    static readonly field_568 = 0;
    // 854 obf: bootstrap.bpr._bma
    static readonly field_909 = 255;
}
