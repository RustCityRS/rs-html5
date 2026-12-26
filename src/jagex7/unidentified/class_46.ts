import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.bjq.a
// 789 obf: bootstrap.bjq
export class class_46 {
    private constructor() {}

    // 789 obf: bootstrap.bjq._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.bjq._nf
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec2 _hb;\n';
        if (arg0.isEnabled(EffectType.field_610)) {
            var1 += 'attribute vec4 _he;\n';
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += 'attribute vec2 _hl;\n';
        }
        var1 += 'uniform mat4 _c;\n';
        if (arg0.isEnabled(EffectType.field_610)) {
            var1 += 'varying vec4 _ks;\n';
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += 'varying vec2 _ku;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_c*vec4(_hb,-1.0,1.0);\n';
        if (arg0.isEnabled(EffectType.field_610)) {
            var1 += '_ks=_he/255.0;\n';
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += '_ku=_hl/32767.0;\n';
        }
        var1 += '}';
        return var1;
    }

    // 789 obf: bootstrap.bjq._ng
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_459);
        if (arg0.isEnabled(EffectType.field_610)) {
            var1.push(ShaderElement.field_461);
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1.push(ShaderElement.field_466);
        }
        var1.push(ShaderElement.field_340);
        return var1;
    }
}
