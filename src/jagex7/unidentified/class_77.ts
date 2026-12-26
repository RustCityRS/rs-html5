import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { ReflectionManager } from '../graphics/runetek7/reflection/ReflectionManager';
// 789 obf: bootstrap.bqp.a

// 789 obf: bootstrap.bqp
export class class_77 extends ClientOption {
    // 789 obf: bootstrap.bqp.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.bqp._pi
    override method_210(arg0?: unknown, arg1?: unknown): void {
        if (this.value === class_77.LOW) {
            ReflectionManager.method_710();
        } else {
            ReflectionManager.method_709();
        }
    }

    // 789 obf: bootstrap.bqp._pj
    override method_212(): number {
        return class_77.LOW;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.bqp._pl
    static readonly LOW = 0;
    // 789 obf: bootstrap.bqp._po
    static readonly HIGH = 1;
}
