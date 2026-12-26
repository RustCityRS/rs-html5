import type { EffectList } from '../runetek7/effects/EffectList';
import { EffectType } from '../runetek7/effects/EffectType';
import { ShaderElement } from '../runetek7/materials/shaders/ShaderElement';
import { ShaderType } from '../runetek7/materials/shaders/ShaderType';

// 789 obf: bootstrap.bku
export class ViewTransforms {
    // 789 obf: bootstrap.bku._jbn
    field_942: number;
    // 789 obf: bootstrap.bku._jbp
    readonly projectionMatrix: Float32Array;
    // 789 obf: bootstrap.bku._jbq
    readonly field_943: Float32Array;
    // 789 obf: bootstrap.bku._jbs
    readonly field_944: Float32Array;
    // 789 obf: bootstrap.bku._jbu
    private readonly field_945: Float32Array;

    // 789 obf: bootstrap.bku.<init>
    constructor(arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array) {
        this.field_942 = 0;
        this.projectionMatrix = arg0;
        this.field_943 = arg1;
        this.field_944 = arg2;
        this.field_945 = arg3;
    }

    // 789 obf: bootstrap.bku._jbv
    method_936(): void {
        this.field_942 += 1;
    }

    // 789 obf: bootstrap.bku._jbw
    method_887(arg0: {
        // 789 obf: bootstrap._bqo
        field_699: ViewTransforms;
        // 789 obf: bootstrap._jbx
        field_941: number;

        // 789 obf: bootstrap._trh
        method_495: (arg0: unknown, arg1: Float32Array) => void;

        // 789 obf: bootstrap._ber
        getID: () => unknown;

        // 789 obf: bootstrap._tpw
        method_476: () => unknown;
    }): undefined {
        let var1: EffectList | undefined = undefined;

        if (arg0.field_699 === this && arg0.field_941 === this.field_942) {
            return;
        }
        arg0.method_495(ShaderElement.field_340, this.projectionMatrix);
        arg0.method_495(ShaderElement.field_341, this.field_943);
        const selector = arg0.getID();
        if (selector === ShaderType.field_665.id || selector === ShaderType.field_666.id || selector === ShaderType.field_546.id) {
            var1 = arg0.method_476() as EffectList | undefined;
            if (!var1!.isEnabled(EffectType.field_552) && !var1!.isEnabled(EffectType.field_611) && !var1!.isEnabled(EffectType.field_541) && var1!.isEnabled(EffectType.field_553)) {
                arg0.method_495(ShaderElement.field_426, this.field_945);
            }
        } else if (selector === ShaderType.field_660.id) {
            var1 = arg0.method_476() as EffectList | undefined;
            if (!var1!.isEnabled(EffectType.field_552) && !var1!.isEnabled(EffectType.field_611) && !var1!.isEnabled(EffectType.field_541)) {
                arg0.method_495(ShaderElement.field_426, this.field_945);
                if (var1!.isEnabled(EffectType.field_594) || var1!.isEnabled(EffectType.field_604)) {
                    arg0.method_495(ShaderElement.field_424, this.field_944);
                }
            }
        }
        arg0.field_699 = this;
        arg0.field_941 = this.field_942;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
