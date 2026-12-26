import { ClientOption } from '../ClientOption';
// 831 obf: bootstrap.bs.a

// 831 obf: bootstrap.bs
export class AnimationDetailOption extends ClientOption {
    // 831 obf: bootstrap.bs.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.bs._qd
    override method_143(): number {
        return AnimationDetailOption.HIGH;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.bs._qe
    static readonly LOW = 0;
    // 831 obf: bootstrap.bs._qg
    static readonly HIGH = 1;
}
