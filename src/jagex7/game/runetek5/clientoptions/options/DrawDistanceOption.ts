import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 855 obf: bootstrap.bwu.a

// 855 obf: bootstrap.bwu
export class DrawDistanceOption extends ClientOption {
    // 855 obf: bootstrap.bwu.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.bwu._pq
    override method_132(): number {
        return DrawDistanceOption.field_1883;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.bwu._cak
    static readonly field_1883 = 0;
    // 855 obf: bootstrap.bwu._ps
    static readonly LOW = 1;
    // 855 obf: bootstrap.bwu._pu
    static readonly field_84 = 2;
    // 855 obf: bootstrap.bwu._pw
    static readonly HIGH = 3;
    // 855 obf: bootstrap.bwu._caj
    static readonly field_821 = 4;
}
