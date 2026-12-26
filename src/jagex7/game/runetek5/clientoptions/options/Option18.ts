import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 789 obf: bootstrap.bxi.b

// 789 obf: bootstrap.bxi
export class Option18 extends ClientOption {
    // 789 obf: bootstrap.bxi.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.bxi._pj
    override method_212(): number {
        return Option18.field_718;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.bxi._bie
    static readonly field_718 = 0;
    // 789 obf: bootstrap.bxi._cre
    static readonly field_719 = 1;
}
