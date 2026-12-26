import type { ClientOptions } from '../ClientOptions';
import { BloomQuality } from '../../../../graphics/postprocess/effects/BloomQuality';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 854 obf: bootstrap.bx
export class BloomOption extends ClientOption {
    // 854 obf: bootstrap.bx.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.bx._qa
    override method_530(): number {
        return BloomQuality.field_568;
    }

    // 854 obf: bootstrap.bx._pv
    override method_528(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._xkx
            method_698: (arg0: number) => void;

            // 854 obf: bootstrap._xkv
            method_697: (arg0: number) => void;

            // 854 obf: bootstrap._krg
            method_608: (arg0: number) => { method_502: (arg0: number) => void };
        }
    ): void {
        if (this.value === BloomQuality.field_568) {
            arg1.method_698(EffectId.field_90);
        } else {
            arg1.method_697(EffectId.field_90);
            arg1.method_608(EffectId.field_90).method_502(this.value);
        }
    }

    // 854 obf: bootstrap.bx._bix
    override method_529(arg0: {
        // 854 obf: bootstrap._mfo
        method_305: () => boolean;

        // 854 obf: bootstrap._mfp
        method_1237: () => boolean;
    }): boolean {
        return arg0.method_305() && arg0.method_1237();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
