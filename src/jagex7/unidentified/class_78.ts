import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import type { EffectState } from '../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { EffectId } from '../graphics/runetek7/effects/EffectId';
// 855 obf: bootstrap.gf.b

// 855 obf: bootstrap.gf
export class class_78 extends ClientOption {
    // 855 obf: bootstrap.gf.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.gf._po
    override method_130(arg0: unknown, arg1: EffectState): void {
        if (this.value === class_78.field_838) {
            arg1.method_617(EffectId.field_650);
        } else {
            arg1.method_616(EffectId.field_650);
        }
    }

    // 855 obf: bootstrap.gf._pq
    override method_132(): number {
        return class_78.field_838;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.gf._bio
    static readonly field_838 = 0;
    // 855 obf: bootstrap.gf._crm
    static readonly field_1687 = 1;
}
