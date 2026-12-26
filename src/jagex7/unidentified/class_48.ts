import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.bpr.a
// 822 obf: bootstrap.bpr
export class class_48 {
    private constructor() {}

    // 822 obf: bootstrap.bpr._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.bpr._ng
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec2 _gs;\n';
        if (arg0.isEnabled(EffectType.field_140)) {
            var1 += 'attribute vec4 _gu;\n';
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += 'attribute vec2 _hb;\n';
        }
        var1 += 'uniform mat4 _c;\n';
        if (arg0.isEnabled(EffectType.field_140)) {
            var1 += 'varying vec4 _kk;\n';
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += 'varying vec2 _kl;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_c*vec4(_gs,-1.0,1.0);\n';
        if (arg0.isEnabled(EffectType.field_140)) {
            var1 += '_kk=_gu/255.0;\n';
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += '_kl=_hb/32767.0;\n';
        }
        var1 += '}';
        return var1;
    }

    // 822 obf: bootstrap.bpr._ni
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_362);
        if (arg0.isEnabled(EffectType.field_140)) {
            var1.push(ShaderElement.field_364);
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1.push(ShaderElement.field_369);
        }
        var1.push(ShaderElement.field_243);
        return var1;
    }
}
