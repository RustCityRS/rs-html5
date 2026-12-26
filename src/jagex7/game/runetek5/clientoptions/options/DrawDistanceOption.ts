import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 780 obf: bootstrap.bjb.a

// 780 obf: bootstrap.bjb
export class DrawDistanceOption extends ClientOption {
    // 780 obf: bootstrap.bjb.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.bjb._pg
    override method_133(): number {
        return DrawDistanceOption.field_539;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.bjb._cav
    static readonly field_539 = 0;
    // 780 obf: bootstrap.bjb._pi
    static readonly LOW = 1;
    // 780 obf: bootstrap.bjb._pk
    static readonly field_538 = 2;
    // 780 obf: bootstrap.bjb._po
    static readonly HIGH = 3;
    // 780 obf: bootstrap.bjb._car
    static readonly field_537 = 4;
}
