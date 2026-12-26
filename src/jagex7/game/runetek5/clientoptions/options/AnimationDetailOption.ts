import { ClientOption } from '../ClientOption';
// 855 obf: bootstrap.bvc.a

// 855 obf: bootstrap.bvc
export class AnimationDetailOption extends ClientOption {
    // 855 obf: bootstrap.bvc.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.bvc._pq
    override method_132(): number {
        return AnimationDetailOption.HIGH;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.bvc._ps
    static readonly LOW = 0;
    // 855 obf: bootstrap.bvc._pw
    static readonly HIGH = 1;
}
