import { ClientOption } from '../ClientOption';
// 822 obf: bootstrap.bel.a

// 822 obf: bootstrap.bel
export class AnimationDetailOption extends ClientOption {
    // 822 obf: bootstrap.bel.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.bel._pl
    override method_211(): number {
        return AnimationDetailOption.HIGH;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.bel._pn
    static readonly LOW = 0;
    // 822 obf: bootstrap.bel._pq
    static readonly HIGH = 1;
}
