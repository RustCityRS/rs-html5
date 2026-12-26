import type { ClientOptions } from '../ClientOptions';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
import { ClientOption } from '../ClientOption';
// 831 obf: bootstrap.cca.a

// 831 obf: bootstrap.cca
export class WaterDetailOption extends ClientOption {
    // 831 obf: bootstrap.cca.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.cca._qb
    override method_141(arg0?: unknown, arg1?: unknown): void {
        if (this.value === WaterDetailOption.LOW) {
            ReflectionManager.method_599();
        } else {
            ReflectionManager.method_598();
        }
    }

    // 831 obf: bootstrap.cca._qd
    override method_143(): number {
        return WaterDetailOption.LOW;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.cca._qe
    static readonly LOW = 0;
    // 831 obf: bootstrap.cca._qg
    static readonly HIGH = 1;
}
