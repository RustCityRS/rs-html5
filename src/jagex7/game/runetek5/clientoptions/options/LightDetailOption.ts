import type { ClientOptions } from '../ClientOptions';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.bqy.a

// 858 obf: bootstrap.bqy
export class LightDetailOption extends ClientOption {
    // 858 obf: bootstrap.bqy.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.bqy._pl
    override method_307(arg0: unknown, arg1: EffectState): void {
        if (this.value === LightDetailOption.LOW) {
            arg1.disableEffect(EffectId.POINTLIGHT);
        } else {
            arg1.enableEffect(EffectId.POINTLIGHT);
        }
    }

    // 858 obf: bootstrap.bqy._pn
    override method_309(): number {
        return LightDetailOption.HIGH;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.bqy._pq
    static readonly LOW = 0;
    // 858 obf: bootstrap.bqy._pu
    static readonly HIGH = 1;
}
