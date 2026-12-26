import type { ClientOptions } from '../ClientOptions';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 855 obf: bootstrap.cch.b

// 855 obf: bootstrap.cch
export class AntialiasingOption extends ClientOption {
    // 855 obf: bootstrap.cch.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 855 obf: bootstrap.cch._po
    override method_130(arg0: unknown, arg1: EffectState): void {
        arg1.method_617(EffectId.FXAA);
        if (this.value === AntialiasingOption.FXAA) {
            arg1.method_616(EffectId.FXAA);
        }
    }

    // 855 obf: bootstrap.cch._pq
    override method_132(): number {
        return AntialiasingOption.field_838;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 855 obf: bootstrap.cch._bio
    static readonly field_838 = 0;
    // 855 obf: bootstrap.cch._mc
    static readonly FXAA = 1;
}
