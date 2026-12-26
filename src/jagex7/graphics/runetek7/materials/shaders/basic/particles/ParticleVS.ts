import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 789 obf: bootstrap.bbf.a
// 789 obf: bootstrap.bbf
export class ParticleVS {
    private constructor() {}

    // 789 obf: bootstrap.bbf._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.bbf._nf
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec3 _hb;\n';
        var1 += 'attribute vec4 _he;\n';
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += 'attribute vec4 _hl;\n';
            var1 += 'attribute vec4 _hw;\n';
        }
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'const float _pl=3.14159265358979323846264;\n';
        var1 += 'varying vec4 _ks;\n';
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += 'varying vec4 _ku;\n';
            var1 += 'varying float _lq;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _pq=_e*vec4(_hb.xyz,1.0);\n';
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += 'float _rg=(_hw.y*2.0*_pl)/256.0;\n';
            var1 += 'float _ri=_hl.x*cos(_rg);\n';
            var1 += 'float _rj=_hl.y*sin(_rg);\n';
            var1 += '_pq.x-=_ri;\n';
            var1 += '_pq.y-=_rj;\n';
            var1 += '_ku=_hl;\n';
            var1 += '_ku.x=_hw.z;\n';
            var1 += '_ku.y=_hw.w;\n';
            var1 += '_lq=_hw.x;\n';
        }
        var1 += 'gl_Position=_c*_pq;\n';
        var1 += '_ks=_he;\n';
        var1 += '}';
        return var1;
    }

    // 789 obf: bootstrap.bbf._ng
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_459);
        var1.push(ShaderElement.field_461);
        if (arg0.isEnabled(EffectType.field_597)) {
            var1.push(ShaderElement.field_466);
            var1.push(ShaderElement.field_475);
        }
        var1.push(ShaderElement.field_341);
        var1.push(ShaderElement.field_340);
        return var1;
    }
}
