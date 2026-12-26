import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import type { EffectState } from '../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { EffectId } from '../graphics/runetek7/effects/EffectId';
// 783 obf: bootstrap.jo.b

// 783 obf: bootstrap.jo
export class class_126 extends ClientOption {
    // 783 obf: bootstrap.jo.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.jo._pg
    override method_637(arg0: unknown, arg1: EffectState): void {
        if (this.value === class_126.field_663) {
            arg1.method_640(EffectId.field_382);
        } else {
            arg1.method_641(EffectId.field_382);
        }
    }

    // 783 obf: bootstrap.jo._ph
    override method_639(): number {
        return class_126.field_663;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }

    // 783 obf: bootstrap.jo._bil
    static readonly field_663 = 0;
    // 783 obf: bootstrap.jo._cqe
    static readonly field_918 = 1;
}
