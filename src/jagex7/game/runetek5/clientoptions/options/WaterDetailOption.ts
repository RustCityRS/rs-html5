import type { ClientOptions } from '../ClientOptions';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
import { ClientOption } from '../ClientOption';
// 855 obf: bootstrap.bkd.a

// 855 obf: bootstrap.bkd
export class WaterDetailOption extends ClientOption {
    // 855 obf: bootstrap.bkd.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.bkd._po
    override method_130(arg0?: unknown, arg1?: unknown): void {
        if (this.value === WaterDetailOption.LOW) {
            ReflectionManager.method_615();
        } else {
            ReflectionManager.method_614();
        }
    }

    // 855 obf: bootstrap.bkd._pq
    override method_132(): number {
        return WaterDetailOption.LOW;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.bkd._ps
    static readonly LOW = 0;
    // 855 obf: bootstrap.bkd._pw
    static readonly HIGH = 1;
}
