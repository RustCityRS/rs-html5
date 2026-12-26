import { ClientOption } from '../ClientOption';
// 783 obf: bootstrap.bru.b

// 783 obf: bootstrap.bru
export class CustomCursorsOption extends ClientOption {
    // 783 obf: bootstrap.bru.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.bru._ph
    override method_639(): number {
        return CustomCursorsOption.field_918;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.bru._bil
    static readonly field_663 = 0;
    // 783 obf: bootstrap.bru._cqe
    static readonly field_918 = 1;
}
