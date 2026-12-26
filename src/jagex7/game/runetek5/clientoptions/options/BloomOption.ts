import type { ClientOptions } from '../ClientOptions';
import { BloomQuality } from '../../../../graphics/postprocess/effects/BloomQuality';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 822 obf: bootstrap.ia
export class BloomOption extends ClientOption {
    // 822 obf: bootstrap.ia.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.ia._pl
    override method_211(): number {
        return BloomQuality.field_526;
    }

    // 822 obf: bootstrap.ia._pk
    override method_209(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._wwd
            method_369: (arg0: number) => void;

            // 822 obf: bootstrap._wwb
            method_370: (arg0: number) => void;

            // 822 obf: bootstrap._kmx
            method_212: (arg0: number) => { method_496: (arg0: number) => void };
        }
    ): void {
        if (this.value === BloomQuality.field_526) {
            arg1.method_369(EffectId.field_386);
        } else {
            arg1.method_370(EffectId.field_386);
            arg1.method_212(EffectId.field_386).method_496(this.value);
        }
    }

    // 822 obf: bootstrap.ia._bix
    override method_210(arg0: {
        // 822 obf: bootstrap._mao
        method_158: () => boolean;

        // 822 obf: bootstrap._mar
        method_1016: () => boolean;
    }): boolean {
        return arg0.method_158() && arg0.method_1016();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
