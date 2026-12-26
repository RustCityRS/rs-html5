import type { EffectList } from '../../../../../effects/EffectList';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 855 obf: bootstrap.bao.a
// 855 obf: bootstrap.bao
export class ModelBillboardVS {
    private constructor() {}

    // 855 obf: bootstrap.bao._ni
    static method_357(): string {
        {
            return '';
        }
    }

    // 855 obf: bootstrap.bao._nk
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec4 _hg;\n';
        var1 += 'attribute vec4 _hi;\n';
        var1 += 'attribute vec4 _hq;\n';
        var1 += 'attribute vec4 _id;\n';
        if (arg0.isEnabled(EffectType.field_637) || arg0.isEnabled(EffectType.field_627)) {
            var1 += 'attribute vec4 _hl;\n';
        }
        var1 += 'attribute vec4 _ig;\n';
        var1 += 'const float _pk=3.14159265358979323846264;\n';
        var1 += 'uniform mat4 _f;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform vec4 _fj;\n';
        if (arg0.isEnabled(EffectType.field_637)) {
            var1 += 'uniform vec4 _bc[' + 3 * AnimationConstants.field_669 + '];\n';
            var1 += 'uniform vec4 _be[' + AnimationConstants.field_670 + '];\n';
            var1 += 'uniform vec4 _bf[' + AnimationConstants.field_671 * 2 + '];\n';
        }
        var1 += 'varying vec4 _kz;\n';
        var1 += 'varying vec4 _la;\n';
        var1 += 'varying vec4 _ou;\n';
        if (arg0.isEnabled(EffectType.field_627)) {
            var1 += 'varying float _lt;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec2 _js=_hq.xy;\n';
        var1 += 'float _pm=_ig.x;\n';
        if (arg0.isEnabled(EffectType.field_637)) {
            var1 += 'int _ow=int(_hl.y*3.0);\n';
            var1 += 'mat4 _po=mat4(';
            var1 += 'vec4(_bc[_ow].xyz,0.0),';
            var1 += 'vec4(_bc[_ow].w,_bc[_ow+1].xy,0.0),';
            var1 += 'vec4(_bc[_ow+1].zw,_bc[_ow+2].x,0.0),';
            var1 += 'vec4(_bc[_ow+2].yzw,1.0));\n';
            var1 += 'vec4 _pq=_e*_f*_po*vec4(_hg.xyz,1.0);\n';
            var1 += '_pq.xy+=_bf[int(_hl.w)].xy;\n';
            var1 += '_js.xy*=_bf[int(_hl.w)].zw;\n';
            var1 += '_pm+=_bf[int(_hl.w)+1].x;\n';
        } else {
            var1 += 'vec4 _pq=_e*_f*vec4(_hg.xyz,1.0);\n';
        }
        var1 += '_pm=(_pm*2.0*_pk)/256.0;\n';
        var1 += '_js.x*=cos(_pm);\n';
        var1 += '_js.y*=sin(_pm);\n';
        var1 += '_pq.xy+=_js.xy;\n';
        var1 += '_pq.z+=_hg.w;\n';
        var1 += 'gl_Position=_c*_pq;\n';
        var1 += '_kz=_hi;\n';
        if (arg0.isEnabled(EffectType.field_637)) {
            var1 += '_kz.a+=_be[int(_hl.z)].a;\n';
            var1 += '_kz.a=clamp(_kz.a,0.0,1.0);\n';
        }
        var1 += '_kz+=_fj;\n';
        var1 += '_la=_hq;\n';
        var1 += '_la.x=_ig.y;\n';
        var1 += '_la.y=_ig.z;\n';
        var1 += '_ou=_id;\n';
        if (arg0.isEnabled(EffectType.field_627)) {
            var1 += '_lt=_hl.x;\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 855 obf: bootstrap.bao._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_292);
        var1.push(ShaderElement.field_297);
        var1.push(ShaderElement.field_307);
        if (arg0.isEnabled(EffectType.field_637) || arg0.isEnabled(EffectType.field_627)) {
            var1.push(ShaderElement.field_294);
        }
        var1.push(ShaderElement.field_309);
        var1.push(ShaderElement.field_172);
        var1.push(ShaderElement.field_173);
        var1.push(ShaderElement.field_171);
        var1.push(ShaderElement.field_258);
        if (arg0.isEnabled(EffectType.field_637)) {
            var1.push(ShaderElement.field_190);
            var1.push(ShaderElement.field_191);
            var1.push(ShaderElement.field_192);
        }
        return var1;
    }
}
