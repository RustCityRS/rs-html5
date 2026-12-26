import type { ClientOptions } from '../ClientOptions';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 831 obf: bootstrap.bcu.b

// 831 obf: bootstrap.bcu
export class AntialiasingOption extends ClientOption {
    // 831 obf: bootstrap.bcu.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 831 obf: bootstrap.bcu._qb
    override method_141(arg0: unknown, arg1: EffectState): void {
        arg1.method_601(EffectId.FXAA);
        if (this.value === AntialiasingOption.FXAA) {
            arg1.method_600(EffectId.FXAA);
        }
    }

    // 831 obf: bootstrap.bcu._qd
    override method_143(): number {
        return AntialiasingOption.field_1103;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 831 obf: bootstrap.bcu._bju
    static readonly field_1103 = 0;
    // 831 obf: bootstrap.bcu._mf
    static readonly FXAA = 1;
}
