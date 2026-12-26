import type { ClientOptions } from '../game/runetek5/clientoptions/ClientOptions';
import { ClientOption } from '../game/runetek5/clientoptions/ClientOption';
import { BloomQuality } from '../graphics/postprocess/effects/BloomQuality';
import { EffectId } from '../graphics/runetek7/effects/EffectId';
// 789 obf: bootstrap.bpm
export class class_74 extends ClientOption {
    // 789 obf: bootstrap.bpm.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 789 obf: bootstrap.bpm._pj
    override method_212(): number {
        return BloomQuality.field_718;
    }

    // 789 obf: bootstrap.bpm._pi
    override method_210(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._wek
            method_545: (arg0: number) => void;

            // 789 obf: bootstrap._wei
            method_546: (arg0: number) => void;

            // 789 obf: bootstrap._kiz
            method_643: (arg0: number) => { method_687: (arg0: number) => void };
        }
    ): void {
        if (this.value === BloomQuality.field_718) {
            arg1.method_545(EffectId.field_544);
        } else {
            arg1.method_546(EffectId.field_544);
            arg1.method_643(EffectId.field_544).method_687(this.value);
        }
    }

    // 789 obf: bootstrap.bpm._bid
    override method_211(arg0: {
        // 789 obf: bootstrap._lvd
        method_171: () => boolean;

        // 789 obf: bootstrap._lvf
        method_1036: () => boolean;
    }): boolean {
        return arg0.method_171() && arg0.method_1036();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
