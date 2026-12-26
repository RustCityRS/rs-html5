import { ClientOption } from '../ClientOption';
// 789 obf: bootstrap.blf.a

// 789 obf: bootstrap.blf
export class AnimationDetailOption extends ClientOption {
    // 789 obf: bootstrap.blf.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.blf._pj
    override method_212(): number {
        return AnimationDetailOption.HIGH;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.blf._pl
    static readonly LOW = 0;
    // 789 obf: bootstrap.blf._po
    static readonly HIGH = 1;
}
