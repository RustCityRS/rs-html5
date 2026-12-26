import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 854 obf: bootstrap.bqd.b

// 854 obf: bootstrap.bqd
export class HardShadowsOption extends ClientOption {
    // 854 obf: bootstrap.bqd.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.bqd._pv
    override method_528(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._xkx
            method_698: (arg0: number) => void;

            // 854 obf: bootstrap._xkv
            method_697: (arg0: number) => void;

            // 854 obf: bootstrap._krg
            method_608: (arg0: number) => { method_656: (arg0: number) => void };
        }
    ): void {
        if (this.value === HardShadowsOption.field_568) {
            arg1.method_698(EffectId.field_87);
        } else {
            arg1.method_697(EffectId.field_87);
            const var1 = arg1.method_608(EffectId.field_87);
            var1.method_656(3 - this.value);
        }
    }

    // 854 obf: bootstrap.bqd._qa
    override method_530(): number {
        return HardShadowsOption.field_568;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.bqd._biy
    static readonly field_568 = 0;
    // 854 obf: bootstrap.bqd._xgm
    static readonly field_1103 = 3;
    // 854 obf: bootstrap.bqd._xgo
    static readonly field_1104 = 2;
    // 854 obf: bootstrap.bqd._xgp
    static readonly field_1105 = 1;
}
