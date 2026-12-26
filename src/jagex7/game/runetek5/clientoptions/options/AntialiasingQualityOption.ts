import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 854 obf: bootstrap.bgp.b

// 854 obf: bootstrap.bgp
export class AntialiasingQualityOption extends ClientOption {
    // 854 obf: bootstrap.bgp.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 854 obf: bootstrap.bgp._pv
    override method_528(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._krg
            method_608: (arg0: number) => { method_641: (arg0: number) => void };
        }
    ): void {
        arg1.method_608(EffectId.FXAA).method_641(this.value);
    }

    // 854 obf: bootstrap.bgp._qa
    override method_530(): number {
        return AntialiasingQualityOption.field_458;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 854 obf: bootstrap.bgp._qb
    static readonly LOW = 0;
    // 854 obf: bootstrap.bgp._qd
    static readonly field_458 = 1;
    // 854 obf: bootstrap.bgp._qe
    static readonly HIGH = 2;
    // 854 obf: bootstrap.bgp._qf
    static readonly field_569 = 3;
}
