import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 780 obf: bootstrap.bkj.b

// 780 obf: bootstrap.bkj
export class Option18 extends ClientOption {
    // 780 obf: bootstrap.bkj.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.bkj._pg
    override method_133(): number {
        return Option18.field_264;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.bkj._bja
    static readonly field_264 = 0;
    // 780 obf: bootstrap.bkj._cqn
    static readonly field_396 = 1;
}
