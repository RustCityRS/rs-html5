import type { ClientOptions } from '../ClientOptions';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 783 obf: bootstrap.brt.b

// 783 obf: bootstrap.brt
export class AntialiasingOption extends ClientOption {
    // 783 obf: bootstrap.brt.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.brt._pg
    override method_637(arg0: unknown, arg1: EffectState): void {
        arg1.method_640(EffectId.FXAA);
        if (this.value === AntialiasingOption.FXAA) {
            arg1.method_641(EffectId.FXAA);
        }
    }

    // 783 obf: bootstrap.brt._ph
    override method_639(): number {
        return AntialiasingOption.field_663;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.brt._bil
    static readonly field_663 = 0;
    // 783 obf: bootstrap.brt._ly
    static readonly FXAA = 1;
}
