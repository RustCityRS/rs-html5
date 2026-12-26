import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import type { EffectState } from '../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { EffectId } from '../graphics/runetek7/effects/EffectId';
// 854 obf: bootstrap.bkz.b

// 854 obf: bootstrap.bkz
export class class_31 extends ClientOption {
    // 854 obf: bootstrap.bkz.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.bkz._pv
    override method_528(arg0: unknown, arg1: EffectState): void {
        if (this.value === class_31.field_568) {
            arg1.method_698(EffectId.field_100);
        } else {
            arg1.method_697(EffectId.field_100);
        }
    }

    // 854 obf: bootstrap.bkz._qa
    override method_530(): number {
        return class_31.field_568;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.bkz._biy
    static readonly field_568 = 0;
    // 854 obf: bootstrap.bkz._csd
    static readonly field_1143 = 1;
}
