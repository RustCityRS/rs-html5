import type { ClientOptions } from '../ClientOptions';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 831 obf: bootstrap.um.a

// 831 obf: bootstrap.um
export class LightDetailOption extends ClientOption {
    // 831 obf: bootstrap.um.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.um._qb
    override method_141(arg0: unknown, arg1: EffectState): void {
        if (this.value === LightDetailOption.LOW) {
            arg1.method_601(EffectId.field_643);
        } else {
            arg1.method_600(EffectId.field_643);
        }
    }

    // 831 obf: bootstrap.um._qd
    override method_143(): number {
        return LightDetailOption.HIGH;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.um._qe
    static readonly LOW = 0;
    // 831 obf: bootstrap.um._qg
    static readonly HIGH = 1;
}
