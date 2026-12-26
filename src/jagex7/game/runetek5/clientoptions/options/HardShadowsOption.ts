import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 822 obf: bootstrap.xr.b

// 822 obf: bootstrap.xr
export class HardShadowsOption extends ClientOption {
    // 822 obf: bootstrap.xr.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.xr._pk
    override method_209(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._wwd
            method_369: (arg0: number) => void;

            // 822 obf: bootstrap._wwb
            method_370: (arg0: number) => void;

            // 822 obf: bootstrap._kmx
            method_212: (arg0: number) => { method_428: (arg0: number) => void };
        }
    ): void {
        if (this.value === HardShadowsOption.field_526) {
            arg1.method_369(EffectId.field_384);
        } else {
            arg1.method_370(EffectId.field_384);
            const var1 = arg1.method_212(EffectId.field_384);
            var1.method_428(3 - this.value);
        }
    }

    // 822 obf: bootstrap.xr._pl
    override method_211(): number {
        return HardShadowsOption.field_526;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.xr._biy
    static readonly field_526 = 0;
    // 822 obf: bootstrap.xr._wrk
    static readonly field_1016 = 3;
    // 822 obf: bootstrap.xr._wrl
    static readonly field_1017 = 2;
    // 822 obf: bootstrap.xr._wrn
    static readonly field_1018 = 1;
}
