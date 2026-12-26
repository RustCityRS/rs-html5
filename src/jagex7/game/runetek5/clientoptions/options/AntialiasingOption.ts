import type { ClientOptions } from '../ClientOptions';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 780 obf: bootstrap.bkl.a

// 780 obf: bootstrap.bkl
export class AntialiasingOption extends ClientOption {
    // 780 obf: bootstrap.bkl.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 780 obf: bootstrap.bkl._oz
    override method_131(arg0: unknown, arg1: EffectState): void {
        arg1.method_168(EffectId.FXAA);
        if (this.value === AntialiasingOption.FXAA) {
            arg1.method_169(EffectId.FXAA);
        }
    }

    // 780 obf: bootstrap.bkl._pg
    override method_133(): number {
        return AntialiasingOption.field_264;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 780 obf: bootstrap.bkl._bja
    static readonly field_264 = 0;
    // 780 obf: bootstrap.bkl._lu
    static readonly FXAA = 1;
}
