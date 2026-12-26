import { ClientOption } from '../ClientOption';
// 854 obf: bootstrap.hq.b

// 854 obf: bootstrap.hq
export class AnimationDetailOption extends ClientOption {
    // 854 obf: bootstrap.hq.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.hq._qa
    override method_530(): number {
        return AnimationDetailOption.HIGH;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.hq._qb
    static readonly LOW = 0;
    // 854 obf: bootstrap.hq._qe
    static readonly HIGH = 1;
}
