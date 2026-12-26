import type { EffectList } from '../runetek7/effects/EffectList';
import { EffectType } from '../runetek7/effects/EffectType';
import { ShaderElement } from '../runetek7/materials/shaders/ShaderElement';
import { ShaderType } from '../runetek7/materials/shaders/ShaderType';

// 858 obf: bootstrap.bny
export class ViewTransforms {
    // 858 obf: bootstrap.bny.version
    version: number;
    // 858 obf: bootstrap.bny._jkm
    readonly projectionMatrix: Float32Array;
    // 858 obf: bootstrap.bny._jko
    readonly viewMatrix: Float32Array;
    // 858 obf: bootstrap.bny._jkp
    readonly field_856: Float32Array;
    // 858 obf: bootstrap.bny._jkr
    private readonly cameraPosition: Float32Array;

    // 858 obf: bootstrap.bny.<init>
    constructor(arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array) {
        this.version = 0;
        this.projectionMatrix = arg0;
        this.viewMatrix = arg1;
        this.field_856 = arg2;
        this.cameraPosition = arg3;
    }

    // 858 obf: bootstrap.bny._jks
    method_827(): void {
        this.version += 1;
    }

    // 858 obf: bootstrap.bny._jkt
    method_465(arg0: {
        // 858 obf: bootstrap._brh
        field_336: ViewTransforms;
        // 858 obf: bootstrap._jkv
        field_855: number;

        // 858 obf: bootstrap._urn
        method_177: (arg0: unknown, arg1: Float32Array) => void;

        // 858 obf: bootstrap._bfv
        getID: () => unknown;

        // 858 obf: bootstrap._uqi
        getEffectList: () => unknown;
    }): undefined {
        let var1: EffectList | undefined = undefined;

        if (arg0.field_336 === this && arg0.field_855 === this.version) {
            return;
        }
        arg0.method_177(ShaderElement.uProjectionMatrix, this.projectionMatrix);
        arg0.method_177(ShaderElement.uViewMatrix, this.viewMatrix);
        const selector = arg0.getID();
        if (selector === ShaderType.TERRAIN.id || selector === ShaderType.WATER.id || selector === ShaderType.SKYBOX.id) {
            var1 = arg0.getEffectList() as EffectList | undefined;
            if (!var1!.isEnabled(EffectType.field_223) && !var1!.isEnabled(EffectType.field_218) && !var1!.isEnabled(EffectType.field_209) && var1!.isEnabled(EffectType.LIGHT_SCATTERING)) {
                arg0.method_177(ShaderElement.uCameraPosition, this.cameraPosition);
            }
        } else if (selector === ShaderType.MODEL_GEOMETRY.id) {
            var1 = arg0.getEffectList() as EffectList | undefined;
            if (!var1!.isEnabled(EffectType.field_223) && !var1!.isEnabled(EffectType.field_218) && !var1!.isEnabled(EffectType.field_209)) {
                arg0.method_177(ShaderElement.uCameraPosition, this.cameraPosition);
                if (var1!.isEnabled(EffectType.SPECULAR_LIGHTING) || var1!.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                    arg0.method_177(ShaderElement.field_156, this.field_856);
                }
            }
        }
        arg0.field_336 = this;
        arg0.field_855 = this.version;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
