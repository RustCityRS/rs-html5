import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import type { EffectState } from '../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { EffectId } from '../graphics/runetek7/effects/EffectId';
// 822 obf: bootstrap.vx.b

// 822 obf: bootstrap.vx
export class class_148 extends ClientOption {
    // 822 obf: bootstrap.vx.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.vx._pk
    override method_209(arg0: unknown, arg1: EffectState): void {
        if (this.value === class_148.field_526) {
            arg1.method_369(EffectId.field_393);
        } else {
            arg1.method_370(EffectId.field_393);
        }
    }

    // 822 obf: bootstrap.vx._pl
    override method_211(): number {
        return class_148.field_526;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.vx._biy
    static readonly field_526 = 0;
    // 822 obf: bootstrap.vx._crw
    static readonly field_527 = 1;
}
