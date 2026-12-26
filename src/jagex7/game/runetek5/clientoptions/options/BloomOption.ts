import type { ClientOptions } from '../ClientOptions';
import { BloomQuality } from '../../../../graphics/postprocess/effects/BloomQuality';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ClientOption } from '../ClientOption';
// 783 obf: bootstrap.bui
export class BloomOption extends ClientOption {
    // 783 obf: bootstrap.bui.<init>
    constructor(arg0: ClientOptions, arg1: number) {
        super(arg0, arg1);
    }

    // 783 obf: bootstrap.bui._ph
    override method_639(): number {
        return BloomQuality.field_663;
    }

    // 783 obf: bootstrap.bui._pg
    override method_637(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._vqu
            method_640: (arg0: number) => void;

            // 783 obf: bootstrap._vqt
            method_641: (arg0: number) => void;

            // 783 obf: bootstrap._kez
            method_642: (arg0: number) => { method_759: (arg0: number) => void };
        }
    ): void {
        if (this.value === BloomQuality.field_663) {
            arg1.method_640(EffectId.field_372);
        } else {
            arg1.method_641(EffectId.field_372);
            arg1.method_642(EffectId.field_372).method_759(this.value);
        }
    }

    // 783 obf: bootstrap.bui._bij
    override method_638(arg0: {
        // 783 obf: bootstrap._lqd
        method_173: () => boolean;

        // 783 obf: bootstrap._lqf
        method_1318: () => boolean;
    }): boolean {
        return arg0.method_173() && arg0.method_1318();
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
