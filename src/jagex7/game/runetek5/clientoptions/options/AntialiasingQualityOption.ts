import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 822 obf: bootstrap.blc.b

// 822 obf: bootstrap.blc
export class AntialiasingQualityOption extends ClientOption {
    // 822 obf: bootstrap.blc.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.blc._pk
    override method_209(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._kmx
            method_212: (arg0: number) => { method_213: (arg0: number) => void };
        }
    ): void {
        arg1.method_212(EffectId.FXAA).method_213(this.value);
    }

    // 822 obf: bootstrap.blc._pl
    override method_211(): number {
        return AntialiasingQualityOption.field_206;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.blc._pn
    static readonly LOW = 0;
    // 822 obf: bootstrap.blc._po
    static readonly field_206 = 1;
    // 822 obf: bootstrap.blc._pq
    static readonly HIGH = 2;
    // 822 obf: bootstrap.blc._pr
    static readonly field_397 = 3;
}
