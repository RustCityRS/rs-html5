import type { EffectList } from '../runetek7/effects/EffectList';
import { EffectType } from '../runetek7/effects/EffectType';
import { ShaderElement } from '../runetek7/materials/shaders/ShaderElement';
import { ShaderType } from '../runetek7/materials/shaders/ShaderType';

// 855 obf: bootstrap.os
export class ViewTransforms {
    // 855 obf: bootstrap.os.version
    version: number;
    // 855 obf: bootstrap.os._jkc
    readonly projectionMatrix: Float32Array;
    // 855 obf: bootstrap.os._jkd
    readonly viewMatrix: Float32Array;
    // 855 obf: bootstrap.os._jkf
    readonly field_1886: Float32Array;
    // 855 obf: bootstrap.os._jkg
    private readonly cameraPosition: Float32Array;

    // 855 obf: bootstrap.os.<init>
    constructor(arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array) {
        this.version = 0;
        this.projectionMatrix = arg0;
        this.viewMatrix = arg1;
        this.field_1886 = arg2;
        this.cameraPosition = arg3;
    }

    // 855 obf: bootstrap.os._jki
    method_1626(): void {
        this.version += 1;
    }

    // 855 obf: bootstrap.os._jkk
    method_810(arg0: {
        // 855 obf: bootstrap._bqo
        field_738: ViewTransforms;
        // 855 obf: bootstrap._jkl
        field_1885: number;

        // 855 obf: bootstrap._uta
        method_414: (arg0: unknown, arg1: Float32Array) => void;

        // 855 obf: bootstrap._bfd
        getID: () => unknown;

        // 855 obf: bootstrap._urt
        method_395: () => unknown;
    }): undefined {
        let var1: EffectList | undefined = undefined;

        if (arg0.field_738 === this && arg0.field_1885 === this.version) {
            return;
        }
        arg0.method_414(ShaderElement.field_171, this.projectionMatrix);
        arg0.method_414(ShaderElement.field_172, this.viewMatrix);
        const selector = arg0.getID();
        if (selector === ShaderType.field_700.id || selector === ShaderType.field_701.id || selector === ShaderType.field_710.id) {
            var1 = arg0.method_395() as EffectList | undefined;
            if (!var1!.isEnabled(EffectType.field_649) && !var1!.isEnabled(EffectType.field_642) && !var1!.isEnabled(EffectType.field_628) && var1!.isEnabled(EffectType.field_650)) {
                arg0.method_414(ShaderElement.field_257, this.cameraPosition);
            }
        } else if (selector === ShaderType.field_695.id) {
            var1 = arg0.method_395() as EffectList | undefined;
            if (!var1!.isEnabled(EffectType.field_649) && !var1!.isEnabled(EffectType.field_642) && !var1!.isEnabled(EffectType.field_628)) {
                arg0.method_414(ShaderElement.field_257, this.cameraPosition);
                if (var1!.isEnabled(EffectType.field_623) || var1!.isEnabled(EffectType.field_635)) {
                    arg0.method_414(ShaderElement.field_255, this.field_1886);
                }
            }
        }
        arg0.field_738 = this;
        arg0.field_1885 = this.version;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
