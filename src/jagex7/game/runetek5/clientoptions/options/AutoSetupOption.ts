import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 783 obf: bootstrap.buv.b

// 783 obf: bootstrap.buv
export class AutoSetupOption extends ClientOption {
    // 783 obf: bootstrap.buv.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.buv._ph
    override method_639(): number {
        return AutoSetupOption.LOW;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.buv._mzw
    static readonly field_1190 = 5;
    // 783 obf: bootstrap.buv._pk
    static readonly HIGH = 4;
    // 783 obf: bootstrap.buv._pj
    static readonly field_960 = 3;
    // 783 obf: bootstrap.buv._pi
    static readonly LOW = 2;
    // 783 obf: bootstrap.buv._caj
    static readonly field_1503 = 1;
    // 783 obf: bootstrap.buv._mzx
    static readonly field_1602 = 0;
}
