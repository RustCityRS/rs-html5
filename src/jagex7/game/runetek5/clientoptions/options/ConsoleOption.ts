import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 854 obf: bootstrap.bvp.a

// 854 obf: bootstrap.bvp
export class ConsoleOption extends ClientOption {
    // 854 obf: bootstrap.bvp.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.bvp._qa
    override method_530(): number {
        return ConsoleOption.field_1344;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.bvp._wsb
    static readonly field_1343 = 0;
    // 854 obf: bootstrap.bvp._wsc
    static readonly field_1344 = 1;
}
