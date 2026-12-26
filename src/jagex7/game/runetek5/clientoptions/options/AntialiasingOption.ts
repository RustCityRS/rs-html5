import type { ClientOptions } from '../ClientOptions';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 822 obf: bootstrap.ca.b

// 822 obf: bootstrap.ca
export class AntialiasingOption extends ClientOption {
    // 822 obf: bootstrap.ca.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 822 obf: bootstrap.ca._pk
    override method_209(arg0: unknown, arg1: EffectState): void {
        arg1.method_369(EffectId.FXAA);
        if (this.value === AntialiasingOption.FXAA) {
            arg1.method_370(EffectId.FXAA);
        }
    }

    // 822 obf: bootstrap.ca._pl
    override method_211(): number {
        return AntialiasingOption.field_526;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 822 obf: bootstrap.ca._biy
    static readonly field_526 = 0;
    // 822 obf: bootstrap.ca._lz
    static readonly FXAA = 1;
}
