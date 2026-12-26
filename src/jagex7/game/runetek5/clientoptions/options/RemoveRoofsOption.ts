import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 780 obf: bootstrap.bxm.a

// 780 obf: bootstrap.bxm
export class RemoveRoofsOption extends ClientOption {
    // 780 obf: bootstrap.bxm.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.bxm._pg
    override method_133(): number {
        return RemoveRoofsOption.field_1287;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.bxm._nve
    static readonly field_1285 = 0;
    // 780 obf: bootstrap.bxm._nvg
    static readonly field_1286 = 1;
    // 780 obf: bootstrap.bxm._nvi
    static readonly field_1287 = 2;
}
