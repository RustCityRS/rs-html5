import { ClientOption } from '../ClientOption';
// 780 obf: bootstrap.bbr.b

// 780 obf: bootstrap.bbr
export class CustomCursorsOption extends ClientOption {
    // 780 obf: bootstrap.bbr.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.bbr._pg
    override method_133(): number {
        return CustomCursorsOption.field_396;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.bbr._bja
    static readonly field_264 = 0;
    // 780 obf: bootstrap.bbr._cqn
    static readonly field_396 = 1;
}
