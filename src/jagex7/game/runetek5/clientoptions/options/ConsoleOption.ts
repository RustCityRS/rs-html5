import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 831 obf: bootstrap.rj.a

// 831 obf: bootstrap.rj
export class ConsoleOption extends ClientOption {
    // 831 obf: bootstrap.rj.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.rj._qd
    override method_143(): number {
        return ConsoleOption.field_1866;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.rj._wod
    static readonly field_1865 = 0;
    // 831 obf: bootstrap.rj._wof
    static readonly field_1866 = 1;
}
