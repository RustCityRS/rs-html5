import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 789 obf: bootstrap.of.a

// 789 obf: bootstrap.of
export class VolumeOption extends ClientOption {
    // 789 obf: bootstrap.of.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.of._pj
    override method_212(): number {
        return Math.round(VolumeOption.field_1044 / 2);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.of._bie
    static readonly field_718 = 0;
    // 789 obf: bootstrap.of._blo
    static readonly field_1044 = 255;
}
