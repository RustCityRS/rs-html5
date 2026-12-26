import { ClientOption } from '../ClientOption';
// 780 obf: bootstrap.xs.a

// 780 obf: bootstrap.xs
export class AnimationDetailOption extends ClientOption {
    // 780 obf: bootstrap.xs.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.xs._pg
    override method_133(): number {
        return AnimationDetailOption.HIGH;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.xs._pi
    static readonly LOW = 0;
    // 780 obf: bootstrap.xs._po
    static readonly HIGH = 1;
}
