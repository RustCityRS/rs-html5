import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
// 780 obf: bootstrap.cx.a

// 780 obf: bootstrap.cx
export class class_111 extends ClientOption {
    // 780 obf: bootstrap.cx.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.cx._pg
    override method_133(): number {
        return class_111.field_324;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.cx._vbi
    static readonly field_323 = 0;
    // 780 obf: bootstrap.cx._vbk
    static readonly field_324 = 1;
}
