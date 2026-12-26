import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import type { EffectState } from '../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { EffectId } from '../graphics/runetek7/effects/EffectId';
// 783 obf: bootstrap.bql.b

// 783 obf: bootstrap.bql
export class class_57 extends ClientOption {
    // 783 obf: bootstrap.bql.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.bql._pg
    override method_637(arg0: unknown, arg1: EffectState): void {
        if (this.value === class_57.field_663) {
            arg1.method_640(EffectId.field_380);
        } else {
            arg1.method_641(EffectId.field_380);
        }
    }

    // 783 obf: bootstrap.bql._ph
    override method_639(): number {
        return class_57.field_663;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.bql._bil
    static readonly field_663 = 0;
    // 783 obf: bootstrap.bql._cqe
    static readonly field_918 = 1;
}
