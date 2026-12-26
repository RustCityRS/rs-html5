import type { ClientOptions } from '../ClientOptions';
import { BloomQuality } from '../../../../graphics/postprocess/effects/BloomQuality';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 855 obf: bootstrap.zi
export class BloomOption extends ClientOption {
    // 855 obf: bootstrap.zi.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.zi._pq
    override method_132(): number {
        return BloomQuality.field_838;
    }

    // 855 obf: bootstrap.zi._po
    override method_130(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._xla
            method_617: (arg0: number) => void;

            // 855 obf: bootstrap._xkz
            method_616: (arg0: number) => void;

            // 855 obf: bootstrap._krv
            method_557: (arg0: number) => { method_576: (arg0: number) => void };
        }
    ): void {
        if (this.value === BloomQuality.field_838) {
            arg1.method_617(EffectId.field_744);
        } else {
            arg1.method_616(EffectId.field_744);
            arg1.method_557(EffectId.field_744).method_576(this.value);
        }
    }

    // 855 obf: bootstrap.zi._bim
    override method_131(arg0: {
        // 855 obf: bootstrap._mfy
        method_94: () => boolean;

        // 855 obf: bootstrap._mga
        method_1071: () => boolean;
    }): boolean {
        return arg0.method_94() && arg0.method_1071();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
