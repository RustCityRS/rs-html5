import type { ClientOptions } from '../ClientOptions';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.bbk.a

// 858 obf: bootstrap.bbk
export class AmbientOcclusionOption extends ClientOption {
    // 858 obf: bootstrap.bbk.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.bbk._pl
    override method_307(arg0: unknown, arg1: EffectState): void {
        if (this.value === AmbientOcclusionOption.OFF) {
            arg1.disableEffect(EffectId.field_209);
        } else {
            arg1.enableEffect(EffectId.field_209);
        }
    }

    // 858 obf: bootstrap.bbk._pn
    override method_309(): number {
        return AmbientOcclusionOption.OFF;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.bbk._bjt
    static readonly OFF = 0;
    // 858 obf: bootstrap.bbk._csk
    static readonly field_957 = 1;
}
