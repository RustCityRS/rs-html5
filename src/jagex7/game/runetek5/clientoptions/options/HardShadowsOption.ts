import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 789 obf: bootstrap.xn.a

// 789 obf: bootstrap.xn
export class HardShadowsOption extends ClientOption {
    // 789 obf: bootstrap.xn.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.xn._pi
    override method_210(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._wek
            method_545: (arg0: number) => void;

            // 789 obf: bootstrap._wei
            method_546: (arg0: number) => void;

            // 789 obf: bootstrap._kiz
            method_643: (arg0: number) => { method_607: (arg0: number) => void };
        }
    ): void {
        if (this.value === HardShadowsOption.field_718) {
            arg1.method_545(EffectId.field_542);
        } else {
            arg1.method_546(EffectId.field_542);
            const var1 = arg1.method_643(EffectId.field_542);
            var1.method_607(3 - this.value);
        }
    }

    // 789 obf: bootstrap.xn._pj
    override method_212(): number {
        return HardShadowsOption.field_718;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.xn._bie
    static readonly field_718 = 0;
    // 789 obf: bootstrap.xn._wbc
    static readonly field_1104 = 3;
    // 789 obf: bootstrap.xn._wbe
    static readonly field_1105 = 2;
    // 789 obf: bootstrap.xn._wbf
    static readonly field_1106 = 1;
}
