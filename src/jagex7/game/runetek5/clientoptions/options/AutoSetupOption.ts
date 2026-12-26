import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 854 obf: bootstrap.zq.b

// 854 obf: bootstrap.zq
export class AutoSetupOption extends ClientOption {
    // 854 obf: bootstrap.zq.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.zq._qa
    override method_530(): number {
        return AutoSetupOption.LOW;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.zq._nty
    static readonly field_738 = 5;
    // 854 obf: bootstrap.zq._qe
    static readonly HIGH = 4;
    // 854 obf: bootstrap.zq._qd
    static readonly field_458 = 3;
    // 854 obf: bootstrap.zq._qb
    static readonly LOW = 2;
    // 854 obf: bootstrap.zq._cay
    static readonly field_975 = 1;
    // 854 obf: bootstrap.zq._nua
    static readonly field_1404 = 0;
}
