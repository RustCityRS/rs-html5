import type { ClientOptions } from '../ClientOptions';
import { BloomQuality } from '../../../../graphics/postprocess/effects/BloomQuality';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.yg
export class BloomOption extends ClientOption {
    // 858 obf: bootstrap.yg.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.yg._pn
    override method_309(): number {
        return BloomQuality.OFF;
    }

    // 858 obf: bootstrap.yg._pl
    override method_307(
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._xkc
            disableEffect: (arg0: number) => void;

            // 858 obf: bootstrap._xkb
            enableEffect: (arg0: number) => void;

            // 858 obf: bootstrap._krk
            getEffect: (arg0: number) => { method_417: (arg0: number) => void };
        }
    ): void {
        if (this.value === BloomQuality.OFF) {
            arg1.disableEffect(EffectId.field_345);
        } else {
            arg1.enableEffect(EffectId.field_345);
            arg1.getEffect(EffectId.field_345).method_417(this.value);
        }
    }

    // 858 obf: bootstrap.yg._bjs
    override method_308(arg0: {
        // 858 obf: bootstrap._mfm
        isTextureFloatSupported: () => boolean;

        // 858 obf: bootstrap._mfo
        isColourBufferFloatSupported: () => boolean;
    }): boolean {
        return arg0.isTextureFloatSupported() && arg0.isColourBufferFloatSupported();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
