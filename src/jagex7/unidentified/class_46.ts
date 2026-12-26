import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import type { EffectState } from '../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { EffectId } from '../graphics/runetek7/effects/EffectId';
// 780 obf: bootstrap.bks.a

// 780 obf: bootstrap.bks
export class class_46 extends ClientOption {
    // 780 obf: bootstrap.bks.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.bks._oz
    override method_131(arg0: unknown, arg1: EffectState): void {
        if (this.value === class_46.field_264) {
            arg1.method_168(EffectId.field_312);
        } else {
            arg1.method_169(EffectId.field_312);
        }
    }

    // 780 obf: bootstrap.bks._pg
    override method_133(): number {
        return class_46.field_264;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.bks._bja
    static readonly field_264 = 0;
    // 780 obf: bootstrap.bks._cqn
    static readonly field_396 = 1;
}
