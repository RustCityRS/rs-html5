import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 783 obf: bootstrap.bms.b

// 783 obf: bootstrap.bms
export class AntialiasingQualityOption extends ClientOption {
    // 783 obf: bootstrap.bms.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.bms._pg
    override method_637(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._kez
            method_642: (arg0: number) => { method_990: (arg0: number) => void };
        }
    ): void {
        arg1.method_642(EffectId.FXAA).method_990(this.value);
    }

    // 783 obf: bootstrap.bms._ph
    override method_639(): number {
        return AntialiasingQualityOption.field_960;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.bms._pi
    static readonly LOW = 0;
    // 783 obf: bootstrap.bms._pj
    static readonly field_960 = 1;
    // 783 obf: bootstrap.bms._pk
    static readonly HIGH = 2;
    // 783 obf: bootstrap.bms._pn
    static readonly field_961 = 3;
}
