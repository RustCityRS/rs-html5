import type { ClientOptions } from '../ClientOptions';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.bbu.a

// 858 obf: bootstrap.bbu
export class WaterDetailOption extends ClientOption {
    // 858 obf: bootstrap.bbu.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.bbu._pl
    override method_307(arg0?: unknown, arg1?: unknown): void {
        if (this.value === WaterDetailOption.LOW) {
            ReflectionManager.method_270();
        } else {
            ReflectionManager.method_271();
        }
    }

    // 858 obf: bootstrap.bbu._pn
    override method_309(): number {
        return WaterDetailOption.LOW;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.bbu._pq
    static readonly LOW = 0;
    // 858 obf: bootstrap.bbu._pu
    static readonly HIGH = 1;
}
