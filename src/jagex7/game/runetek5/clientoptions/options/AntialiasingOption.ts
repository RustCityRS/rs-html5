import type { ClientOptions } from '../ClientOptions';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 858 obf: bootstrap.bqb.a

// 858 obf: bootstrap.bqb
export class AntialiasingOption extends ClientOption {
    // 858 obf: bootstrap.bqb.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 858 obf: bootstrap.bqb._pl
    override method_307(arg0: unknown, arg1: EffectState): void {
        arg1.disableEffect(EffectId.FXAA);
        if (this.value === AntialiasingOption.FXAA) {
            arg1.enableEffect(EffectId.FXAA);
        }
    }

    // 858 obf: bootstrap.bqb._pn
    override method_309(): number {
        return AntialiasingOption.OFF;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 858 obf: bootstrap.bqb._bjt
    static readonly OFF = 0;
    // 858 obf: bootstrap.bqb._lw
    static readonly FXAA = 1;
}
