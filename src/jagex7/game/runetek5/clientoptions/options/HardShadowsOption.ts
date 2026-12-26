import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 855 obf: bootstrap.kg.a

// 855 obf: bootstrap.kg
export class HardShadowsOption extends ClientOption {
    // 855 obf: bootstrap.kg.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.kg._po
    override method_130(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._xla
            method_617: (arg0: number) => void;

            // 855 obf: bootstrap._xkz
            method_616: (arg0: number) => void;

            // 855 obf: bootstrap._krv
            method_557: (arg0: number) => { method_527: (arg0: number) => void };
        }
    ): void {
        if (this.value === HardShadowsOption.field_838) {
            arg1.method_617(EffectId.field_742);
        } else {
            arg1.method_616(EffectId.field_742);
            const var1 = arg1.method_557(EffectId.field_742);
            var1.method_527(3 - this.value);
        }
    }

    // 855 obf: bootstrap.kg._pq
    override method_132(): number {
        return HardShadowsOption.field_838;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.kg._bio
    static readonly field_838 = 0;
    // 855 obf: bootstrap.kg._xgm
    static readonly field_1880 = 3;
    // 855 obf: bootstrap.kg._xgo
    static readonly field_1881 = 2;
    // 855 obf: bootstrap.kg._xgp
    static readonly field_1882 = 1;
}
