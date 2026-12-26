import type { ClientOptions } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
// 822 obf: bootstrap.un.b

// 822 obf: bootstrap.un
export class RemoveRoofsOption extends ClientOption {
    // 822 obf: bootstrap.un.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.un._pl
    override method_211(): number {
        return RemoveRoofsOption.field_1015;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.un._ojz
    static readonly field_1013 = 0;
    // 822 obf: bootstrap.un._okb
    static readonly field_1014 = 1;
    // 822 obf: bootstrap.un._okc
    static readonly field_1015 = 2;
}
