import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 831 obf: bootstrap.bzs.a

// 831 obf: bootstrap.bzs
export class DrawDistanceOption extends ClientOption {
    // 831 obf: bootstrap.bzs.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.bzs._qd
    override method_143(): number {
        return DrawDistanceOption.field_1624;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.bzs._cbw
    static readonly field_1624 = 0;
    // 831 obf: bootstrap.bzs._qe
    static readonly LOW = 1;
    // 831 obf: bootstrap.bzs._qf
    static readonly field_891 = 2;
    // 831 obf: bootstrap.bzs._qg
    static readonly HIGH = 3;
    // 831 obf: bootstrap.bzs._cbu
    static readonly field_660 = 4;
}
