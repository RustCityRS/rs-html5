import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.brw.a

// 858 obf: bootstrap.brw
export class RemoveRoofsOption extends ClientOption {
    // 858 obf: bootstrap.brw.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.brw._pn
    override method_309(): number {
        return RemoveRoofsOption.field_976;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.brw._opk
    static readonly field_974 = 0;
    // 858 obf: bootstrap.brw._opm
    static readonly field_975 = 1;
    // 858 obf: bootstrap.brw._opo
    static readonly field_976 = 2;
}
