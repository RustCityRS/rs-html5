import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
// 831 obf: bootstrap.th.a

// 831 obf: bootstrap.th
export class class_124 extends ClientOption {
    // 831 obf: bootstrap.th.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.th._qd
    override method_143(): number {
        return class_124.field_1625;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.th._bju
    static readonly field_1103 = 0;
    // 831 obf: bootstrap.th._csu
    static readonly field_1625 = 1;
}
