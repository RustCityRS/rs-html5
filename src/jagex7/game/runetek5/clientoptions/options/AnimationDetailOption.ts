import { ClientOption } from '../ClientOption';
// 783 obf: bootstrap.bkr.a

// 783 obf: bootstrap.bkr
export class AnimationDetailOption extends ClientOption {
    // 783 obf: bootstrap.bkr.<init>
    constructor(arg0: unknown, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.bkr._ph
    override method_639(): number {
        return AnimationDetailOption.HIGH;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.bkr._pi
    static readonly LOW = 0;
    // 783 obf: bootstrap.bkr._pk
    static readonly HIGH = 1;
}
