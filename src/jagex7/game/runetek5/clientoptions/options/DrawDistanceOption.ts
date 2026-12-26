import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.bux.a

// 858 obf: bootstrap.bux
export class DrawDistanceOption extends ClientOption {
    // 858 obf: bootstrap.bux.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.bux._pn
    override method_309(): number {
        return DrawDistanceOption.MIN;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.bux._cbu
    static readonly MIN = 0;
    // 858 obf: bootstrap.bux._pq
    static readonly LOW = 1;
    // 858 obf: bootstrap.bux._ps
    static readonly MEDIUM = 2;
    // 858 obf: bootstrap.bux._pu
    static readonly HIGH = 3;
    // 858 obf: bootstrap.bux._cbs
    static readonly MAX = 4;
}
