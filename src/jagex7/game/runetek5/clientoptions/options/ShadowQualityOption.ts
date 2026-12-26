import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.bja.a

// 858 obf: bootstrap.bja
export class ShadowQualityOption extends ClientOption {
    // 858 obf: bootstrap.bja.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.bja._pl
    override method_307(
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._krk
            getEffect: (arg0: number) => { method_217: (arg0: number) => void };
        }
    ): void {
        const var1 = arg1.getEffect(EffectId.SUNLIGHT_SHADOWS);
        var1.method_217(this.value);
    }

    // 858 obf: bootstrap.bja._pn
    override method_309(): number {
        return ShadowQualityOption.field_349;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.bja._pq
    static readonly LOW = 0;
    // 858 obf: bootstrap.bja._egd
    static readonly field_349 = 1;
    // 858 obf: bootstrap.bja._pu
    static readonly HIGH = 2;
    // 858 obf: bootstrap.bja._cbs
    static readonly MAX = 3;
}
