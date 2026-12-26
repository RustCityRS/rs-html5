import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 783 obf: bootstrap.lq.b

// 783 obf: bootstrap.lq
export class RemoveRoofsOption extends ClientOption {
    // 783 obf: bootstrap.lq.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.lq._ph
    override method_639(): number {
        return RemoveRoofsOption.field_1467;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.lq._nvb
    static readonly field_1465 = 0;
    // 783 obf: bootstrap.lq._nvc
    static readonly field_1466 = 1;
    // 783 obf: bootstrap.lq._nvd
    static readonly field_1467 = 2;
}
