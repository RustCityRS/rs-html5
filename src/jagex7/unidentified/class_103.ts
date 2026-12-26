import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.qr.a
// 854 obf: bootstrap.qr
export class class_103 {
    private constructor() {}

    // 854 obf: bootstrap.qr._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.qr._no
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec2 _ha;\n';
        if (arg0.isEnabled(EffectType.field_322)) {
            var1 += 'attribute vec4 _he;\n';
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += 'attribute vec2 _hl;\n';
        }
        var1 += 'uniform mat4 _c;\n';
        if (arg0.isEnabled(EffectType.field_322)) {
            var1 += 'varying vec4 _kr;\n';
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += 'varying vec2 _kt;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_c*vec4(_ha,-1.0,1.0);\n';
        if (arg0.isEnabled(EffectType.field_322)) {
            var1 += '_kr=_he/255.0;\n';
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += '_kt=_hl/32767.0;\n';
        }
        var1 += '}';
        return var1;
    }

    // 854 obf: bootstrap.qr._nq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_220);
        if (arg0.isEnabled(EffectType.field_322)) {
            var1.push(ShaderElement.field_222);
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1.push(ShaderElement.field_227);
        }
        var1.push(ShaderElement.field_101);
        return var1;
    }
}
