import type { EffectList } from '../../../../../effects/EffectList';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 831 obf: bootstrap.ov.a
// 831 obf: bootstrap.ov
export class ModelBillboardVS {
    private constructor() {}

    // 831 obf: bootstrap.ov._nj
    static method_347(): string {
        {
            return '';
        }
    }

    // 831 obf: bootstrap.ov._nv
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec4 _hh;\n';
        var1 += 'attribute vec4 _hl;\n';
        var1 += 'attribute vec4 _ht;\n';
        var1 += 'attribute vec4 _ij;\n';
        if (arg0.isEnabled(EffectType.field_676) || arg0.isEnabled(EffectType.field_667)) {
            var1 += 'attribute vec4 _ho;\n';
        }
        var1 += 'attribute vec4 _im;\n';
        var1 += 'const float _pu=3.14159265358979323846264;\n';
        var1 += 'uniform mat4 _f;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform vec4 _fi;\n';
        if (arg0.isEnabled(EffectType.field_676)) {
            var1 += 'uniform vec4 _be[' + 3 * AnimationConstants.field_946 + '];\n';
            var1 += 'uniform vec4 _bf[' + AnimationConstants.field_947 + '];\n';
            var1 += 'uniform vec4 _bh[' + AnimationConstants.field_948 * 2 + '];\n';
        }
        var1 += 'varying vec4 _le;\n';
        var1 += 'varying vec4 _lf;\n';
        var1 += 'varying vec4 _pb;\n';
        if (arg0.isEnabled(EffectType.field_667)) {
            var1 += 'varying float _ma;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec2 _jy=_ht.xy;\n';
        var1 += 'float _pw=_im.x;\n';
        if (arg0.isEnabled(EffectType.field_676)) {
            var1 += 'int _pd=int(_ho.y*3.0);\n';
            var1 += 'mat4 _py=mat4(';
            var1 += 'vec4(_be[_pd].xyz,0.0),';
            var1 += 'vec4(_be[_pd].w,_be[_pd+1].xy,0.0),';
            var1 += 'vec4(_be[_pd+1].zw,_be[_pd+2].x,0.0),';
            var1 += 'vec4(_be[_pd+2].yzw,1.0));\n';
            var1 += 'vec4 _qa=_e*_f*_py*vec4(_hh.xyz,1.0);\n';
            var1 += '_qa.xy+=_bh[int(_ho.w)].xy;\n';
            var1 += '_jy.xy*=_bh[int(_ho.w)].zw;\n';
            var1 += '_pw+=_bh[int(_ho.w)+1].x;\n';
        } else {
            var1 += 'vec4 _qa=_e*_f*vec4(_hh.xyz,1.0);\n';
        }
        var1 += '_pw=(_pw*2.0*_pu)/256.0;\n';
        var1 += '_jy.x*=cos(_pw);\n';
        var1 += '_jy.y*=sin(_pw);\n';
        var1 += '_qa.xy+=_jy.xy;\n';
        var1 += '_qa.z+=_hh.w;\n';
        var1 += 'gl_Position=_c*_qa;\n';
        var1 += '_le=_hl;\n';
        if (arg0.isEnabled(EffectType.field_676)) {
            var1 += '_le.a+=_bf[int(_ho.z)].a;\n';
            var1 += '_le.a=clamp(_le.a,0.0,1.0);\n';
        }
        var1 += '_le+=_fi;\n';
        var1 += '_lf=_ht;\n';
        var1 += '_lf.x=_im.y;\n';
        var1 += '_lf.y=_im.z;\n';
        var1 += '_pb=_ij;\n';
        if (arg0.isEnabled(EffectType.field_667)) {
            var1 += '_ma=_ho.x;\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 831 obf: bootstrap.ov._oa
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_827);
        var1.push(ShaderElement.field_829);
        var1.push(ShaderElement.field_834);
        var1.push(ShaderElement.field_844);
        if (arg0.isEnabled(EffectType.field_676) || arg0.isEnabled(EffectType.field_667)) {
            var1.push(ShaderElement.field_831);
        }
        var1.push(ShaderElement.field_846);
        var1.push(ShaderElement.field_709);
        var1.push(ShaderElement.field_710);
        var1.push(ShaderElement.field_708);
        var1.push(ShaderElement.field_795);
        if (arg0.isEnabled(EffectType.field_676)) {
            var1.push(ShaderElement.field_727);
            var1.push(ShaderElement.field_728);
            var1.push(ShaderElement.field_729);
        }
        return var1;
    }
}
