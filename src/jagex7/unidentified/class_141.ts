import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.rg.a
// 783 obf: bootstrap.rg
export class class_141 {
    private constructor() {}

    // 783 obf: bootstrap.rg._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.rg._mz
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec2 _gz;\n';
        if (arg0.isEnabled(EffectType.field_413)) {
            var1 += 'attribute vec4 _hc;\n';
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += 'attribute vec2 _hl;\n';
        }
        var1 += 'uniform mat4 _c;\n';
        if (arg0.isEnabled(EffectType.field_413)) {
            var1 += 'varying vec4 _ku;\n';
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += 'varying vec2 _kv;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_c*vec4(_gz,-1.0,1.0);\n';
        if (arg0.isEnabled(EffectType.field_413)) {
            var1 += '_ku=_hc/255.0;\n';
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += '_kv=_hl/32767.0;\n';
        }
        var1 += '}';
        return var1;
    }

    // 783 obf: bootstrap.rg._nf
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_348);
        if (arg0.isEnabled(EffectType.field_413)) {
            var1.push(ShaderElement.field_350);
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1.push(ShaderElement.field_355);
        }
        var1.push(ShaderElement.field_229);
        return var1;
    }
}
