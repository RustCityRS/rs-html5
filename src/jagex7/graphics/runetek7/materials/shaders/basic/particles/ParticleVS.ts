import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 854 obf: bootstrap.bau.a
// 854 obf: bootstrap.bau
export class ParticleVS {
    private constructor() {}

    // 854 obf: bootstrap.bau._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.bau._no
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec3 _ha;\n';
        var1 += 'attribute vec4 _he;\n';
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += 'attribute vec4 _hl;\n';
            var1 += 'attribute vec4 _hw;\n';
        }
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'const float _pi=3.14159265358979323846264;\n';
        var1 += 'varying vec4 _kr;\n';
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += 'varying vec4 _kt;\n';
            var1 += 'varying float _ln;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _po=_e*vec4(_ha.xyz,1.0);\n';
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += 'float _rh=(_hw.y*2.0*_pi)/256.0;\n';
            var1 += 'float _ri=_hl.x*cos(_rh);\n';
            var1 += 'float _rk=_hl.y*sin(_rh);\n';
            var1 += '_po.x-=_ri;\n';
            var1 += '_po.y-=_rk;\n';
            var1 += '_kt=_hl;\n';
            var1 += '_kt.x=_hw.z;\n';
            var1 += '_kt.y=_hw.w;\n';
            var1 += '_ln=_hw.x;\n';
        }
        var1 += 'gl_Position=_c*_po;\n';
        var1 += '_kr=_he;\n';
        var1 += '}';
        return var1;
    }

    // 854 obf: bootstrap.bau._nq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_220);
        var1.push(ShaderElement.field_222);
        if (arg0.isEnabled(EffectType.field_309)) {
            var1.push(ShaderElement.field_227);
            var1.push(ShaderElement.field_236);
        }
        var1.push(ShaderElement.field_102);
        var1.push(ShaderElement.field_101);
        return var1;
    }
}
