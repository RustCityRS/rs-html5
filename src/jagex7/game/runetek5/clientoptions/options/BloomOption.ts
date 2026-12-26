import type { ClientOptions } from '../ClientOptions';
import { BloomQuality } from '../../../../graphics/postprocess/effects/BloomQuality';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 831 obf: bootstrap.bab
export class BloomOption extends ClientOption {
    // 831 obf: bootstrap.bab.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.bab._qd
    override method_143(): number {
        return BloomQuality.field_1103;
    }

    // 831 obf: bootstrap.bab._qb
    override method_141(
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._xgu
            method_601: (arg0: number) => void;

            // 831 obf: bootstrap._xgs
            method_600: (arg0: number) => void;

            // 831 obf: bootstrap._kte
            method_144: (arg0: number) => { method_485: (arg0: number) => void };
        }
    ): void {
        if (this.value === BloomQuality.field_1103) {
            arg1.method_601(EffectId.field_648);
        } else {
            arg1.method_600(EffectId.field_648);
            arg1.method_144(EffectId.field_648).method_485(this.value);
        }
    }

    // 831 obf: bootstrap.bab._bjt
    override method_142(arg0: {
        // 831 obf: bootstrap._mgu
        method_435: () => boolean;

        // 831 obf: bootstrap._mgv
        method_1101: () => boolean;
    }): boolean {
        return arg0.method_435() && arg0.method_1101();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
