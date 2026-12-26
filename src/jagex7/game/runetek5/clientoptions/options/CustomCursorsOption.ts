import { ClientOption } from '../ClientOption';
// 822 obf: bootstrap.bvt.b

// 822 obf: bootstrap.bvt
export class CustomCursorsOption extends ClientOption {
    // 822 obf: bootstrap.bvt.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.bvt._pl
    override method_211(): number {
        return CustomCursorsOption.field_527;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.bvt._biy
    static readonly field_526 = 0;
    // 822 obf: bootstrap.bvt._crw
    static readonly field_527 = 1;
}
