import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 831 obf: bootstrap.bzk.b

// 831 obf: bootstrap.bzk
export class HardShadowsOption extends ClientOption {
    // 831 obf: bootstrap.bzk.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.bzk._qb
    override method_141(
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._xgu
            method_601: (arg0: number) => void;

            // 831 obf: bootstrap._xgs
            method_600: (arg0: number) => void;

            // 831 obf: bootstrap._kte
            method_144: (arg0: number) => { method_535: (arg0: number) => void };
        }
    ): void {
        if (this.value === HardShadowsOption.field_1103) {
            arg1.method_601(EffectId.field_645);
        } else {
            arg1.method_600(EffectId.field_645);
            const var1 = arg1.method_144(EffectId.field_645);
            var1.method_535(3 - this.value);
        }
    }

    // 831 obf: bootstrap.bzk._qd
    override method_143(): number {
        return HardShadowsOption.field_1103;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.bzk._bju
    static readonly field_1103 = 0;
    // 831 obf: bootstrap.bzk._xcm
    static readonly field_1822 = 3;
    // 831 obf: bootstrap.bzk._xcn
    static readonly field_1823 = 2;
    // 831 obf: bootstrap.bzk._xcp
    static readonly field_1824 = 1;
}
