import type { ClientOptions } from '../ClientOptions';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 783 obf: bootstrap.bqu.b

// 783 obf: bootstrap.bqu
export class HardShadowsOption extends ClientOption {
    // 783 obf: bootstrap.bqu.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.bqu._pg
    override method_637(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._vqu
            method_640: (arg0: number) => void;

            // 783 obf: bootstrap._vqt
            method_641: (arg0: number) => void;

            // 783 obf: bootstrap._kez
            method_642: (arg0: number) => { method_643: (arg0: number) => void };
        }
    ): void {
        if (this.value === HardShadowsOption.field_663) {
            arg1.method_640(EffectId.field_370);
        } else {
            arg1.method_641(EffectId.field_370);
            const var1 = arg1.method_642(EffectId.field_370);
            var1.method_643(3 - this.value);
        }
    }

    // 783 obf: bootstrap.bqu._ph
    override method_639(): number {
        return HardShadowsOption.field_663;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.bqu._bil
    static readonly field_663 = 0;
    // 783 obf: bootstrap.bqu._vnq
    static readonly field_664 = 3;
    // 783 obf: bootstrap.bqu._vns
    static readonly field_665 = 2;
    // 783 obf: bootstrap.bqu._vnu
    static readonly field_666 = 1;
}
