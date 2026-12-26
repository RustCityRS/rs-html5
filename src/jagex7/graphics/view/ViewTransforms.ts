import type { EffectList } from '../runetek7/effects/EffectList';
import { EffectType } from '../runetek7/effects/EffectType';
import { ShaderElement } from '../runetek7/materials/shaders/ShaderElement';
import { ShaderType } from '../runetek7/materials/shaders/ShaderType';

// 780 obf: bootstrap.is
export class ViewTransforms {
    // 780 obf: bootstrap.is._izu
    field_536: number;
    // 780 obf: bootstrap.is._izw
    readonly projectionMatrix: Float32Array;
    // 780 obf: bootstrap.is._izy
    readonly field_1135: Float32Array;
    // 780 obf: bootstrap.is._jaa
    readonly field_1289: Float32Array;
    // 780 obf: bootstrap.is._jab
    private readonly field_1290: Float32Array;

    // 780 obf: bootstrap.is.<init>
    constructor(arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array) {
        this.field_536 = 0;
        this.projectionMatrix = arg0;
        this.field_1135 = arg1;
        this.field_1289 = arg2;
        this.field_1290 = arg3;
    }

    // 780 obf: bootstrap.is._jad
    method_1306(): void {
        this.field_536 += 1;
    }

    // 780 obf: bootstrap.is._jae
    method_988(arg0: {
        // 780 obf: bootstrap._bqh
        field_280: ViewTransforms;
        // 780 obf: bootstrap._jag
        field_1288: number;

        // 780 obf: bootstrap._tff
        method_156: (arg0: unknown, arg1: Float32Array) => void;

        // 780 obf: bootstrap._bfj
        getID: () => unknown;

        // 780 obf: bootstrap._tdt
        method_137: () => unknown;
    }): undefined {
        let var1: EffectList | undefined = undefined;

        if (arg0.field_280 === this && arg0.field_1288 === this.field_536) {
            return;
        }
        arg0.method_156(ShaderElement.field_63, this.projectionMatrix);
        arg0.method_156(ShaderElement.field_64, this.field_1135);
        const selector = arg0.getID();
        if (selector === ShaderType.field_512.id || selector === ShaderType.field_514.id || selector === ShaderType.field_391.id) {
            var1 = arg0.method_137() as EffectList | undefined;
            if (!var1!.isEnabled(EffectType.field_312) && !var1!.isEnabled(EffectType.field_305) && !var1!.isEnabled(EffectType.field_291) && var1!.isEnabled(EffectType.field_313)) {
                arg0.method_156(ShaderElement.field_149, this.field_1290);
            }
        } else if (selector === ShaderType.field_769.id) {
            var1 = arg0.method_137() as EffectList | undefined;
            if (!var1!.isEnabled(EffectType.field_312) && !var1!.isEnabled(EffectType.field_305) && !var1!.isEnabled(EffectType.field_291)) {
                arg0.method_156(ShaderElement.field_149, this.field_1290);
                if (var1!.isEnabled(EffectType.field_285) || var1!.isEnabled(EffectType.field_298)) {
                    arg0.method_156(ShaderElement.field_147, this.field_1289);
                }
            }
        }
        arg0.field_280 = this;
        arg0.field_1288 = this.field_536;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
