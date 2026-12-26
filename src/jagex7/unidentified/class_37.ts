import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import type { EffectState } from '../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { EffectId } from '../graphics/runetek7/effects/EffectId';
// 789 obf: bootstrap.bhe.a

// 789 obf: bootstrap.bhe
export class class_37 extends ClientOption {
    // 789 obf: bootstrap.bhe.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.bhe._pi
    override method_210(arg0: unknown, arg1: EffectState): void {
        if (this.value === class_37.field_718) {
            arg1.method_545(EffectId.field_541);
        } else {
            arg1.method_546(EffectId.field_541);
        }
    }

    // 789 obf: bootstrap.bhe._pj
    override method_212(): number {
        return class_37.field_718;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.bhe._bie
    static readonly field_718 = 0;
    // 789 obf: bootstrap.bhe._cre
    static readonly field_719 = 1;
}
