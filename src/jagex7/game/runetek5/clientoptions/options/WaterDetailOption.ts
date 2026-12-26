import type { ClientOptions } from '../ClientOptions';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
import { ClientOption } from '../ClientOption';
// 822 obf: bootstrap.vm.a

// 822 obf: bootstrap.vm
export class WaterDetailOption extends ClientOption {
    // 822 obf: bootstrap.vm.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.vm._pk
    override method_209(arg0?: unknown, arg1?: unknown): void {
        if (this.value === WaterDetailOption.LOW) {
            ReflectionManager.method_537();
        } else {
            ReflectionManager.method_536();
        }
    }

    // 822 obf: bootstrap.vm._pl
    override method_211(): number {
        return WaterDetailOption.LOW;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.vm._pn
    static readonly LOW = 0;
    // 822 obf: bootstrap.vm._pq
    static readonly HIGH = 1;
}
