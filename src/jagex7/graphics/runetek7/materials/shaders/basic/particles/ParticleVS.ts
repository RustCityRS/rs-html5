import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 831 obf: bootstrap.byd.a
// 831 obf: bootstrap.byd
export class ParticleVS {
    private constructor() {}

    // 831 obf: bootstrap.byd._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.byd._nv
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec3 _hh;\n';
        var1 += 'attribute vec4 _hl;\n';
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += 'attribute vec4 _ht;\n';
            var1 += 'attribute vec4 _ih;\n';
        }
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'const float _pu=3.14159265358979323846264;\n';
        var1 += 'varying vec4 _le;\n';
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += 'varying vec4 _lf;\n';
            var1 += 'varying float _ma;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _qa=_e*vec4(_hh.xyz,1.0);\n';
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += 'float _rk=(_ih.y*2.0*_pu)/256.0;\n';
            var1 += 'float _rl=_ht.x*cos(_rk);\n';
            var1 += 'float _rn=_ht.y*sin(_rk);\n';
            var1 += '_qa.x-=_rl;\n';
            var1 += '_qa.y-=_rn;\n';
            var1 += '_lf=_ht;\n';
            var1 += '_lf.x=_ih.z;\n';
            var1 += '_lf.y=_ih.w;\n';
            var1 += '_ma=_ih.x;\n';
        }
        var1 += 'gl_Position=_c*_qa;\n';
        var1 += '_le=_hl;\n';
        var1 += '}';
        return var1;
    }

    // 831 obf: bootstrap.byd._oa
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_827);
        var1.push(ShaderElement.field_829);
        if (arg0.isEnabled(EffectType.field_666)) {
            var1.push(ShaderElement.field_834);
            var1.push(ShaderElement.field_843);
        }
        var1.push(ShaderElement.field_709);
        var1.push(ShaderElement.field_708);
        return var1;
    }
}
