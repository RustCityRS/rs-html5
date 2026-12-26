import type { EffectList } from '../../../../../effects/EffectList';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 789 obf: bootstrap.bdw.a
// 789 obf: bootstrap.bdw
export class ModelBillboardVS {
    private constructor() {}

    // 789 obf: bootstrap.bdw._mz
    static method_461(): string {
        {
            return '';
        }
    }

    // 789 obf: bootstrap.bdw._nf
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec4 _hb;\n';
        var1 += 'attribute vec4 _he;\n';
        var1 += 'attribute vec4 _hl;\n';
        var1 += 'attribute vec4 _hy;\n';
        if (arg0.isEnabled(EffectType.field_606) || arg0.isEnabled(EffectType.field_598)) {
            var1 += 'attribute vec4 _hh;\n';
        }
        var1 += 'attribute vec4 _ia;\n';
        var1 += 'const float _pl=3.14159265358979323846264;\n';
        var1 += 'uniform mat4 _g;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform vec4 _fk;\n';
        if (arg0.isEnabled(EffectType.field_606)) {
            var1 += 'uniform vec4 _bf[' + 3 * AnimationConstants.field_637 + '];\n';
            var1 += 'uniform vec4 _bh[' + AnimationConstants.field_638 + '];\n';
            var1 += 'uniform vec4 _bj[' + AnimationConstants.field_639 * 2 + '];\n';
        }
        var1 += 'varying vec4 _ks;\n';
        var1 += 'varying vec4 _ku;\n';
        var1 += 'varying vec4 _ou;\n';
        if (arg0.isEnabled(EffectType.field_598)) {
            var1 += 'varying float _lq;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec2 _jl=_hl.xy;\n';
        var1 += 'float _pn=_ia.x;\n';
        if (arg0.isEnabled(EffectType.field_606)) {
            var1 += 'int _ov=int(_hh.y*3.0);\n';
            var1 += 'mat4 _po=mat4(';
            var1 += 'vec4(_bf[_ov].xyz,0.0),';
            var1 += 'vec4(_bf[_ov].w,_bf[_ov+1].xy,0.0),';
            var1 += 'vec4(_bf[_ov+1].zw,_bf[_ov+2].x,0.0),';
            var1 += 'vec4(_bf[_ov+2].yzw,1.0));\n';
            var1 += 'vec4 _pq=_e*_g*_po*vec4(_hb.xyz,1.0);\n';
            var1 += '_pq.xy+=_bj[int(_hh.w)].xy;\n';
            var1 += '_jl.xy*=_bj[int(_hh.w)].zw;\n';
            var1 += '_pn+=_bj[int(_hh.w)+1].x;\n';
        } else {
            var1 += 'vec4 _pq=_e*_g*vec4(_hb.xyz,1.0);\n';
        }
        var1 += '_pn=(_pn*2.0*_pl)/256.0;\n';
        var1 += '_jl.x*=cos(_pn);\n';
        var1 += '_jl.y*=sin(_pn);\n';
        var1 += '_pq.xy+=_jl.xy;\n';
        var1 += '_pq.z+=_hb.w;\n';
        var1 += 'gl_Position=_c*_pq;\n';
        var1 += '_ks=_he;\n';
        if (arg0.isEnabled(EffectType.field_606)) {
            var1 += '_ks.a+=_bh[int(_hh.z)].a;\n';
            var1 += '_ks.a=clamp(_ks.a,0.0,1.0);\n';
        }
        var1 += '_ks+=_fk;\n';
        var1 += '_ku=_hl;\n';
        var1 += '_ku.x=_ia.y;\n';
        var1 += '_ku.y=_ia.z;\n';
        var1 += '_ou=_hy;\n';
        if (arg0.isEnabled(EffectType.field_598)) {
            var1 += '_lq=_hh.x;\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 789 obf: bootstrap.bdw._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_459);
        var1.push(ShaderElement.field_461);
        var1.push(ShaderElement.field_466);
        var1.push(ShaderElement.field_476);
        if (arg0.isEnabled(EffectType.field_606) || arg0.isEnabled(EffectType.field_598)) {
            var1.push(ShaderElement.field_463);
        }
        var1.push(ShaderElement.field_478);
        var1.push(ShaderElement.field_341);
        var1.push(ShaderElement.field_342);
        var1.push(ShaderElement.field_340);
        var1.push(ShaderElement.field_427);
        if (arg0.isEnabled(EffectType.field_606)) {
            var1.push(ShaderElement.field_359);
            var1.push(ShaderElement.field_360);
            var1.push(ShaderElement.field_361);
        }
        return var1;
    }
}
