import { ClientOption } from '../ClientOption';
// 831 obf: bootstrap.xo.b

// 831 obf: bootstrap.xo
export class CustomCursorsOption extends ClientOption {
    // 831 obf: bootstrap.xo.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.xo._qd
    override method_143(): number {
        return CustomCursorsOption.field_1625;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.xo._bju
    static readonly field_1103 = 0;
    // 831 obf: bootstrap.xo._csu
    static readonly field_1625 = 1;
}
