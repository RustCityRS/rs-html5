import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.rh.a

// 858 obf: bootstrap.rh
export class CustomCursorsOption extends ClientOption {
    // 858 obf: bootstrap.rh.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.rh._pn
    override method_309(): number {
        return CustomCursorsOption.field_957;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.rh._bjt
    static readonly OFF = 0;
    // 858 obf: bootstrap.rh._csk
    static readonly field_957 = 1;
}
