import type { ClientOptions } from '../ClientOptions';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 822 obf: bootstrap.sv.a

// 822 obf: bootstrap.sv
export class LightDetailOption extends ClientOption {
    // 822 obf: bootstrap.sv.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.sv._pk
    override method_209(arg0: unknown, arg1: EffectState): void {
        if (this.value === LightDetailOption.LOW) {
            arg1.method_369(EffectId.field_383);
        } else {
            arg1.method_370(EffectId.field_383);
        }
    }

    // 822 obf: bootstrap.sv._pl
    override method_211(): number {
        return LightDetailOption.HIGH;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.sv._pn
    static readonly LOW = 0;
    // 822 obf: bootstrap.sv._pq
    static readonly HIGH = 1;
}
