import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
// 789 obf: bootstrap.bvp.a

// 789 obf: bootstrap.bvp
export class class_102 extends ClientOption {
    // 789 obf: bootstrap.bvp.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.bvp._pj
    override method_212(): number {
        return class_102.field_1103;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.bvp._vow
    static readonly field_1102 = 0;
    // 789 obf: bootstrap.bvp._voy
    static readonly field_1103 = 1;
}
