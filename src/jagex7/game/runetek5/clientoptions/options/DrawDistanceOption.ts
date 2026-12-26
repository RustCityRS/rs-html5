import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 789 obf: bootstrap.bmt.a

// 789 obf: bootstrap.bmt
export class DrawDistanceOption extends ClientOption {
    // 789 obf: bootstrap.bmt.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.bmt._pj
    override method_212(): number {
        return DrawDistanceOption.field_1100;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.bmt._cba
    static readonly field_1100 = 0;
    // 789 obf: bootstrap.bmt._pl
    static readonly LOW = 1;
    // 789 obf: bootstrap.bmt._pn
    static readonly field_213 = 2;
    // 789 obf: bootstrap.bmt._po
    static readonly HIGH = 3;
    // 789 obf: bootstrap.bmt._cay
    static readonly field_741 = 4;
}
