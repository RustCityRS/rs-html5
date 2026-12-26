import type { ClientOptions } from '../ClientOptions';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 854 obf: bootstrap.bbf.b

// 854 obf: bootstrap.bbf
export class AntialiasingOption extends ClientOption {
    // 854 obf: bootstrap.bbf.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.bbf._pv
    override method_528(arg0: unknown, arg1: EffectState): void {
        arg1.method_698(EffectId.FXAA);
        if (this.value === AntialiasingOption.FXAA) {
            arg1.method_697(EffectId.FXAA);
        }
    }

    // 854 obf: bootstrap.bbf._qa
    override method_530(): number {
        return AntialiasingOption.field_568;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.bbf._biy
    static readonly field_568 = 0;
    // 854 obf: bootstrap.bbf._mc
    static readonly FXAA = 1;
}
