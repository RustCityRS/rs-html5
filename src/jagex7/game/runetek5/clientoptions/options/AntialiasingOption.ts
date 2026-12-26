import type { ClientOptions } from '../ClientOptions';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 789 obf: bootstrap.bab.a

// 789 obf: bootstrap.bab
export class AntialiasingOption extends ClientOption {
    // 789 obf: bootstrap.bab.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.bab._pi
    override method_210(arg0: unknown, arg1: EffectState): void {
        arg1.method_545(EffectId.FXAA);
        if (this.value === AntialiasingOption.FXAA) {
            arg1.method_546(EffectId.FXAA);
        }
    }

    // 789 obf: bootstrap.bab._pj
    override method_212(): number {
        return AntialiasingOption.field_718;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 789 obf: bootstrap.bab._bie
    static readonly field_718 = 0;
    // 789 obf: bootstrap.bab._lw
    static readonly FXAA = 1;
}
