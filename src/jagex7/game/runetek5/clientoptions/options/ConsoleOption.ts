import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.cbg.a

// 858 obf: bootstrap.cbg
export class ConsoleOption extends ClientOption {
    // 858 obf: bootstrap.cbg.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.cbg._pn
    override method_309(): number {
        return ConsoleOption.field_946;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.cbg._wrm
    static readonly field_945 = 0;
    // 858 obf: bootstrap.cbg._wrn
    static readonly field_946 = 1;
}
