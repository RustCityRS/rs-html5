import type { ClientOptions } from '../ClientOptions';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
import { ClientOption } from '../ClientOption';
// 854 obf: bootstrap.gr.a

// 854 obf: bootstrap.gr
export class WaterDetailOption extends ClientOption {
    // 854 obf: bootstrap.gr.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.gr._pv
    override method_528(arg0?: unknown, arg1?: unknown): void {
        if (this.value === WaterDetailOption.LOW) {
            ReflectionManager.method_338();
        } else {
            ReflectionManager.method_339();
        }
    }

    // 854 obf: bootstrap.gr._qa
    override method_530(): number {
        return WaterDetailOption.LOW;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.gr._qb
    static readonly LOW = 0;
    // 854 obf: bootstrap.gr._qe
    static readonly HIGH = 1;
}
