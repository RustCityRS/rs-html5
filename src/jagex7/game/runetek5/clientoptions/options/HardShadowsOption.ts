import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 780 obf: bootstrap.bjt.a

// 780 obf: bootstrap.bjt
export class HardShadowsOption extends ClientOption {
    // 780 obf: bootstrap.bjt.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.bjt._oz
    override method_131(
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._vps
            method_168: (arg0: number) => void;

            // 780 obf: bootstrap._vpq
            method_169: (arg0: number) => void;

            // 780 obf: bootstrap._kff
            method_703: (arg0: number) => { method_667: (arg0: number) => void };
        }
    ): void {
        if (this.value === HardShadowsOption.field_264) {
            arg1.method_168(EffectId.field_385);
        } else {
            arg1.method_169(EffectId.field_385);
            const var1 = arg1.method_703(EffectId.field_385);
            var1.method_667(3 - this.value);
        }
    }

    // 780 obf: bootstrap.bjt._pg
    override method_133(): number {
        return HardShadowsOption.field_264;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.bjt._bja
    static readonly field_264 = 0;
    // 780 obf: bootstrap.bjt._vmg
    static readonly field_1282 = 3;
    // 780 obf: bootstrap.bjt._vmh
    static readonly field_1283 = 2;
    // 780 obf: bootstrap.bjt._vmi
    static readonly field_1284 = 1;
}
