import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import type { EffectState } from '../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { EffectId } from '../graphics/runetek7/effects/EffectId';
// 822 obf: bootstrap.ec.b

// 822 obf: bootstrap.ec
export class class_98 extends ClientOption {
    // 822 obf: bootstrap.ec.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.ec._pk
    override method_209(arg0: unknown, arg1: EffectState): void {
        if (this.value === class_98.field_526) {
            arg1.method_369(EffectId.field_148);
        } else {
            arg1.method_370(EffectId.field_148);
        }
    }

    // 822 obf: bootstrap.ec._pl
    override method_211(): number {
        return class_98.field_526;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.ec._biy
    static readonly field_526 = 0;
    // 822 obf: bootstrap.ec._crw
    static readonly field_527 = 1;
}
