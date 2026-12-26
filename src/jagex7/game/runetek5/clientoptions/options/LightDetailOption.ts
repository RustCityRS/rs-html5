import type { ClientOptions } from '../ClientOptions';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 854 obf: bootstrap.sn.b

// 854 obf: bootstrap.sn
export class LightDetailOption extends ClientOption {
    // 854 obf: bootstrap.sn.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.sn._pv
    override method_528(arg0: unknown, arg1: EffectState): void {
        if (this.value === LightDetailOption.LOW) {
            arg1.method_698(EffectId.field_85);
        } else {
            arg1.method_697(EffectId.field_85);
        }
    }

    // 854 obf: bootstrap.sn._qa
    override method_530(): number {
        return LightDetailOption.HIGH;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.sn._qb
    static readonly LOW = 0;
    // 854 obf: bootstrap.sn._qe
    static readonly HIGH = 1;
}
