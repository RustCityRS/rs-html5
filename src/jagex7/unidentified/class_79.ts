import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.btf.a
// 780 obf: bootstrap.btf
export class class_79 {
    private constructor() {}

    // 780 obf: bootstrap.btf._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.btf._mq
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec2 _gu;\n';
        if (arg0.isEnabled(EffectType.field_304)) {
            var1 += 'attribute vec4 _gw;\n';
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'attribute vec2 _hd;\n';
        }
        var1 += 'uniform mat4 _b;\n';
        if (arg0.isEnabled(EffectType.field_304)) {
            var1 += 'varying vec4 _kl;\n';
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'varying vec2 _kn;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_b*vec4(_gu,-1.0,1.0);\n';
        if (arg0.isEnabled(EffectType.field_304)) {
            var1 += '_kl=_gw/255.0;\n';
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += '_kn=_hd/32767.0;\n';
        }
        var1 += '}';
        return var1;
    }

    // 780 obf: bootstrap.btf._mu
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_182);
        if (arg0.isEnabled(EffectType.field_304)) {
            var1.push(ShaderElement.field_184);
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1.push(ShaderElement.field_189);
        }
        var1.push(ShaderElement.field_63);
        return var1;
    }
}
