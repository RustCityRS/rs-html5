import type { ClientOptions } from '../ClientOptions';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
import { ClientOption } from '../ClientOption';
// 783 obf: bootstrap.rj.a

// 783 obf: bootstrap.rj
export class WaterDetailOption extends ClientOption {
    // 783 obf: bootstrap.rj.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.rj._pg
    override method_637(arg0?: unknown, arg1?: unknown): void {
        if (this.value === WaterDetailOption.LOW) {
            ReflectionManager.method_937();
        } else {
            ReflectionManager.method_938();
        }
    }

    // 783 obf: bootstrap.rj._ph
    override method_639(): number {
        return WaterDetailOption.LOW;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.rj._pi
    static readonly LOW = 0;
    // 783 obf: bootstrap.rj._pk
    static readonly HIGH = 1;
}
