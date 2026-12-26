import { ClientOption } from '../ClientOption';
// 854 obf: bootstrap.oi.b

// 854 obf: bootstrap.oi
export class CustomCursorsOption extends ClientOption {
    // 854 obf: bootstrap.oi.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.oi._qa
    override method_530(): number {
        return CustomCursorsOption.field_1143;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.oi._biy
    static readonly field_568 = 0;
    // 854 obf: bootstrap.oi._csd
    static readonly field_1143 = 1;
}
