import type { ClientOptions } from '../ClientOptions';
import { BloomQuality } from '../../../../graphics/postprocess/effects/BloomQuality';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 780 obf: bootstrap.ct
export class BloomOption extends ClientOption {
    // 780 obf: bootstrap.ct.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.ct._pg
    override method_133(): number {
        return BloomQuality.field_264;
    }

    // 780 obf: bootstrap.ct._oz
    override method_131(
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._vps
            method_168: (arg0: number) => void;

            // 780 obf: bootstrap._vpq
            method_169: (arg0: number) => void;

            // 780 obf: bootstrap._kff
            method_703: (arg0: number) => { method_680: (arg0: number) => void };
        }
    ): void {
        if (this.value === BloomQuality.field_264) {
            arg1.method_168(EffectId.field_388);
        } else {
            arg1.method_169(EffectId.field_388);
            arg1.method_703(EffectId.field_388).method_680(this.value);
        }
    }

    // 780 obf: bootstrap.ct._biy
    override method_132(arg0: {
        // 780 obf: bootstrap._lqt
        method_608: () => boolean;

        // 780 obf: bootstrap._lqv
        method_1268: () => boolean;
    }): boolean {
        return arg0.method_608() && arg0.method_1268();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
