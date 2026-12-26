import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
// 854 obf: bootstrap.bfx.b

// 854 obf: bootstrap.bfx
export class class_15 extends ClientOption {
    // 854 obf: bootstrap.bfx.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.bfx._qa
    override method_530(): number {
        return class_15.field_1143;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.bfx._biy
    static readonly field_568 = 0;
    // 854 obf: bootstrap.bfx._csd
    static readonly field_1143 = 1;
}
