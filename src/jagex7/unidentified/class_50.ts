import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
// 783 obf: bootstrap.bnl.a

// 783 obf: bootstrap.bnl
export class class_50 extends ClientOption {
    // 783 obf: bootstrap.bnl.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.bnl._ph
    override method_639(): number {
        return class_50.field_1525;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.bnl._vcn
    static readonly field_1524 = 0;
    // 783 obf: bootstrap.bnl._vcp
    static readonly field_1525 = 1;
}
