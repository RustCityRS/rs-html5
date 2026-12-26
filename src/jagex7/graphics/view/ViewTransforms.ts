import type { EffectList } from '../runetek7/effects/EffectList';
import { EffectType } from '../runetek7/effects/EffectType';
import { ShaderElement } from '../runetek7/materials/shaders/ShaderElement';
import { ShaderType } from '../runetek7/materials/shaders/ShaderType';

// 822 obf: bootstrap.byf
export class ViewTransforms {
    // 822 obf: bootstrap.byf.version
    version: number;
    // 822 obf: bootstrap.byf._jgu
    readonly projectionMatrix: Float32Array;
    // 822 obf: bootstrap.byf._jgw
    readonly viewMatrix: Float32Array;
    // 822 obf: bootstrap.byf._jgx
    readonly field_962: Float32Array;
    // 822 obf: bootstrap.byf._jgz
    private readonly cameraPosition: Float32Array;

    // 822 obf: bootstrap.byf.<init>
    constructor(arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array) {
        this.version = 0;
        this.projectionMatrix = arg0;
        this.viewMatrix = arg1;
        this.field_962 = arg2;
        this.cameraPosition = arg3;
    }

    // 822 obf: bootstrap.byf._jha
    method_810(): void {
        this.version += 1;
    }

    // 822 obf: bootstrap.byf._jhc
    method_618(arg0: {
        // 822 obf: bootstrap._bqo
        field_495: ViewTransforms;
        // 822 obf: bootstrap._jhd
        field_961: number;

        // 822 obf: bootstrap._ugd
        method_316: (arg0: unknown, arg1: Float32Array) => void;

        // 822 obf: bootstrap._bfm
        getID: () => unknown;

        // 822 obf: bootstrap._ueu
        method_198: () => unknown;
    }): undefined {
        let var1: EffectList | undefined = undefined;

        if (arg0.field_495 === this && arg0.field_961 === this.version) {
            return;
        }
        arg0.method_316(ShaderElement.field_243, this.projectionMatrix);
        arg0.method_316(ShaderElement.field_244, this.viewMatrix);
        const selector = arg0.getID();
        if (selector === ShaderType.field_442.id || selector === ShaderType.field_443.id || selector === ShaderType.field_389.id) {
            var1 = arg0.method_198() as EffectList | undefined;
            if (!var1!.isEnabled(EffectType.field_148) && !var1!.isEnabled(EffectType.field_141) && !var1!.isEnabled(EffectType.field_127) && var1!.isEnabled(EffectType.field_149)) {
                arg0.method_316(ShaderElement.field_329, this.cameraPosition);
            }
        } else if (selector === ShaderType.field_451.id) {
            var1 = arg0.method_198() as EffectList | undefined;
            if (!var1!.isEnabled(EffectType.field_148) && !var1!.isEnabled(EffectType.field_141) && !var1!.isEnabled(EffectType.field_127)) {
                arg0.method_316(ShaderElement.field_329, this.cameraPosition);
                if (var1!.isEnabled(EffectType.field_121) || var1!.isEnabled(EffectType.field_134)) {
                    arg0.method_316(ShaderElement.field_327, this.field_962);
                }
            }
        }
        arg0.field_495 = this;
        arg0.field_961 = this.version;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
