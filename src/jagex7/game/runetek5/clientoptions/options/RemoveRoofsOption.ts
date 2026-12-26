import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 831 obf: bootstrap.bup.b

// 831 obf: bootstrap.bup
export class RemoveRoofsOption extends ClientOption {
    // 831 obf: bootstrap.bup.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.bup._qd
    override method_143(): number {
        return RemoveRoofsOption.field_1837;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.bup._oqn
    static readonly field_1835 = 0;
    // 831 obf: bootstrap.bup._oqo
    static readonly field_1836 = 1;
    // 831 obf: bootstrap.bup._oqq
    static readonly field_1837 = 2;
}
