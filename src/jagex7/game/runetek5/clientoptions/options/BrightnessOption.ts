import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 854 obf: bootstrap.nv.b

// 854 obf: bootstrap.nv
export class BrightnessOption extends ClientOption {
    // 854 obf: bootstrap.nv.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.nv._qa
    override method_530(): number {
        return BrightnessOption.field_1393;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.nv._hfr
    static readonly field_1390 = 0;
    // 854 obf: bootstrap.nv._hfs
    static readonly field_1391 = 1;
    // 854 obf: bootstrap.nv._hfu
    static readonly field_1392 = 2;
    // 854 obf: bootstrap.nv._hfw
    static readonly field_1393 = 3;
    // 854 obf: bootstrap.nv._hfx
    static readonly field_1394 = 4;
}
