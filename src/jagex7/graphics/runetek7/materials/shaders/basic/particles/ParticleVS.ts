import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 855 obf: bootstrap.bhe.a
// 855 obf: bootstrap.bhe
export class ParticleVS {
    private constructor() {}

    // 855 obf: bootstrap.bhe._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.bhe._nk
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec3 _hg;\n';
        var1 += 'attribute vec4 _hi;\n';
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += 'attribute vec4 _hq;\n';
            var1 += 'attribute vec4 _ic;\n';
        }
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'const float _pk=3.14159265358979323846264;\n';
        var1 += 'varying vec4 _kz;\n';
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += 'varying vec4 _la;\n';
            var1 += 'varying float _lt;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _pq=_e*vec4(_hg.xyz,1.0);\n';
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += 'float _ra=(_ic.y*2.0*_pk)/256.0;\n';
            var1 += 'float _rb=_hq.x*cos(_ra);\n';
            var1 += 'float _rd=_hq.y*sin(_ra);\n';
            var1 += '_pq.x-=_rb;\n';
            var1 += '_pq.y-=_rd;\n';
            var1 += '_la=_hq;\n';
            var1 += '_la.x=_ic.z;\n';
            var1 += '_la.y=_ic.w;\n';
            var1 += '_lt=_ic.x;\n';
        }
        var1 += 'gl_Position=_c*_pq;\n';
        var1 += '_kz=_hi;\n';
        var1 += '}';
        return var1;
    }

    // 855 obf: bootstrap.bhe._nq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_292);
        if (arg0.isEnabled(EffectType.field_626)) {
            var1.push(ShaderElement.field_297);
            var1.push(ShaderElement.field_306);
        }
        var1.push(ShaderElement.field_172);
        var1.push(ShaderElement.field_171);
        return var1;
    }
}
