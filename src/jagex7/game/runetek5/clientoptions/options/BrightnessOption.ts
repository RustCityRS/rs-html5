import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 789 obf: bootstrap.bvn.a

// 789 obf: bootstrap.bvn
export class BrightnessOption extends ClientOption {
    // 789 obf: bootstrap.bvn.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.bvn._pj
    override method_212(): number {
        return BrightnessOption.field_865;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.bvn._hbs
    static readonly field_862 = 0;
    // 789 obf: bootstrap.bvn._hbu
    static readonly field_863 = 1;
    // 789 obf: bootstrap.bvn._hbw
    static readonly field_864 = 2;
    // 789 obf: bootstrap.bvn._hbx
    static readonly field_865 = 3;
    // 789 obf: bootstrap.bvn._hby
    static readonly field_866 = 4;
}
