import type { ClientOptions } from '../ClientOptions';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
import { ClientOption } from '../ClientOption';
// 780 obf: bootstrap.buk.a

// 780 obf: bootstrap.buk
export class WaterDetailOption extends ClientOption {
    // 780 obf: bootstrap.buk.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.buk._oz
    override method_131(arg0?: unknown, arg1?: unknown): void {
        if (this.value === WaterDetailOption.LOW) {
            ReflectionManager.method_734();
        } else {
            ReflectionManager.method_733();
        }
    }

    // 780 obf: bootstrap.buk._pg
    override method_133(): number {
        return WaterDetailOption.LOW;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.buk._pi
    static readonly LOW = 0;
    // 780 obf: bootstrap.buk._po
    static readonly HIGH = 1;
}
