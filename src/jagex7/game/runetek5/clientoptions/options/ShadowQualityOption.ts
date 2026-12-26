import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 822 obf: bootstrap.bsu.b

// 822 obf: bootstrap.bsu
export class ShadowQualityOption extends ClientOption {
    // 822 obf: bootstrap.bsu.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.bsu._pk
    override method_209(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._kmx
            method_212: (arg0: number) => { method_213: (arg0: number) => void };
        }
    ): void {
        const var1 = arg1.method_212(EffectId.field_384);
        var1.method_213(this.value);
    }

    // 822 obf: bootstrap.bsu._pl
    override method_211(): number {
        return ShadowQualityOption.field_394;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.bsu._pn
    static readonly LOW = 0;
    // 822 obf: bootstrap.bsu._eir
    static readonly field_394 = 1;
    // 822 obf: bootstrap.bsu._pq
    static readonly HIGH = 2;
    // 822 obf: bootstrap.bsu._cav
    static readonly field_395 = 3;
}
