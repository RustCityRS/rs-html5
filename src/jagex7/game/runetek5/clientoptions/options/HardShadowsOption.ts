import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.cai.a

// 858 obf: bootstrap.cai
export class HardShadowsOption extends ClientOption {
    // 858 obf: bootstrap.cai.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.cai._pl
    override method_307(
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._xkc
            disableEffect: (arg0: number) => void;

            // 858 obf: bootstrap._xkb
            enableEffect: (arg0: number) => void;

            // 858 obf: bootstrap._krk
            getEffect: (arg0: number) => { method_219: (arg0: number) => void };
        }
    ): void {
        if (this.value === HardShadowsOption.OFF) {
            arg1.disableEffect(EffectId.SUNLIGHT_SHADOWS);
        } else {
            arg1.enableEffect(EffectId.SUNLIGHT_SHADOWS);
            const var1 = arg1.getEffect(EffectId.SUNLIGHT_SHADOWS);
            var1.method_219(3 - this.value);
        }
    }

    // 858 obf: bootstrap.cai._pn
    override method_309(): number {
        return HardShadowsOption.OFF;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.cai._bjt
    static readonly OFF = 0;
    // 858 obf: bootstrap.cai._xft
    static readonly field_1051 = 3;
    // 858 obf: bootstrap.cai._xfv
    static readonly field_1052 = 2;
    // 858 obf: bootstrap.cai._xfw
    static readonly field_1053 = 1;
}
