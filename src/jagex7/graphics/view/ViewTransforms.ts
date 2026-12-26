import type { EffectList } from '../runetek7/effects/EffectList';
import { EffectType } from '../runetek7/effects/EffectType';
import { ShaderElement } from '../runetek7/materials/shaders/ShaderElement';
import { ShaderType } from '../runetek7/materials/shaders/ShaderType';

// 783 obf: bootstrap.bnt
export class ViewTransforms {
    // 783 obf: bootstrap.bnt._izj
    field_592: number;
    // 783 obf: bootstrap.bnt._izk
    readonly projectionMatrix: Float32Array;
    // 783 obf: bootstrap.bnt._izl
    readonly field_1357: Float32Array;
    // 783 obf: bootstrap.bnt._izm
    readonly field_1358: Float32Array;
    // 783 obf: bootstrap.bnt._izn
    private readonly field_1359: Float32Array;

    // 783 obf: bootstrap.bnt.<init>
    constructor(arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array) {
        this.field_592 = 0;
        this.projectionMatrix = arg0;
        this.field_1357 = arg1;
        this.field_1358 = arg2;
        this.field_1359 = arg3;
    }

    // 783 obf: bootstrap.bnt._izp
    method_1220(): void {
        this.field_592 += 1;
    }

    // 783 obf: bootstrap.bnt._izr
    method_1098(arg0: {
        // 783 obf: bootstrap._bqd
        field_842: ViewTransforms;
        // 783 obf: bootstrap._izs
        field_1356: number;

        // 783 obf: bootstrap._tgj
        method_665: (arg0: unknown, arg1: Float32Array) => void;

        // 783 obf: bootstrap._bev
        getID: () => unknown;

        // 783 obf: bootstrap._tfa
        method_646: () => unknown;
    }): undefined {
        let var1: EffectList | undefined = undefined;

        if (arg0.field_842 === this && arg0.field_1356 === this.field_592) {
            return;
        }
        arg0.method_665(ShaderElement.field_229, this.projectionMatrix);
        arg0.method_665(ShaderElement.field_230, this.field_1357);
        const selector = arg0.getID();
        if (selector === ShaderType.field_883.id || selector === ShaderType.field_884.id || selector === ShaderType.field_375.id) {
            var1 = arg0.method_646() as EffectList | undefined;
            if (!var1!.isEnabled(EffectType.field_381) && !var1!.isEnabled(EffectType.field_414) && !var1!.isEnabled(EffectType.field_369) && var1!.isEnabled(EffectType.field_382)) {
                arg0.method_665(ShaderElement.field_315, this.field_1359);
            }
        } else if (selector === ShaderType.field_880.id) {
            var1 = arg0.method_646() as EffectList | undefined;
            if (!var1!.isEnabled(EffectType.field_381) && !var1!.isEnabled(EffectType.field_414) && !var1!.isEnabled(EffectType.field_369)) {
                arg0.method_665(ShaderElement.field_315, this.field_1359);
                if (var1!.isEnabled(EffectType.field_397) || var1!.isEnabled(EffectType.field_407)) {
                    arg0.method_665(ShaderElement.field_313, this.field_1358);
                }
            }
        }
        arg0.field_842 = this;
        arg0.field_1356 = this.field_592;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
