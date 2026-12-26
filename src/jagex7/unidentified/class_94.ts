import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
// 783 obf: bootstrap.bzh.b

// 783 obf: bootstrap.bzh
export class class_94 extends ClientOption {
    // 783 obf: bootstrap.bzh.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.bzh._ph
    override method_639(): number {
        return class_94.field_918;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.bzh._bil
    static readonly field_663 = 0;
    // 783 obf: bootstrap.bzh._cqe
    static readonly field_918 = 1;
}
