import type { ClientOptions } from '../ClientOptions';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 855 obf: bootstrap.gz.a

// 855 obf: bootstrap.gz
export class LightDetailOption extends ClientOption {
    // 855 obf: bootstrap.gz.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.gz._po
    override method_130(arg0: unknown, arg1: EffectState): void {
        if (this.value === LightDetailOption.LOW) {
            arg1.method_617(EffectId.field_741);
        } else {
            arg1.method_616(EffectId.field_741);
        }
    }

    // 855 obf: bootstrap.gz._pq
    override method_132(): number {
        return LightDetailOption.HIGH;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.gz._ps
    static readonly LOW = 0;
    // 855 obf: bootstrap.gz._pw
    static readonly HIGH = 1;
}
