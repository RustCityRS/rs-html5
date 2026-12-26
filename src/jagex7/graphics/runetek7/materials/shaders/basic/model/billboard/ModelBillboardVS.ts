import type { EffectList } from '../../../../../effects/EffectList';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 783 obf: bootstrap.sy.a
// 783 obf: bootstrap.sy
export class ModelBillboardVS {
    private constructor() {}

    // 783 obf: bootstrap.sy._mw
    static method_201(): string {
        {
            return '';
        }
    }

    // 783 obf: bootstrap.sy._mz
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec4 _gz;\n';
        var1 += 'attribute vec4 _hc;\n';
        var1 += 'attribute vec4 _hl;\n';
        var1 += 'attribute vec4 _ib;\n';
        if (arg0.isEnabled(EffectType.field_409) || arg0.isEnabled(EffectType.field_401)) {
            var1 += 'attribute vec4 _hg;\n';
        }
        var1 += 'attribute vec4 _if;\n';
        var1 += 'const float _pj=3.14159265358979323846264;\n';
        var1 += 'uniform mat4 _g;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform vec4 _fg;\n';
        if (arg0.isEnabled(EffectType.field_409)) {
            var1 += 'uniform vec4 _bi[' + 3 * AnimationConstants.field_854 + '];\n';
            var1 += 'uniform vec4 _bj[' + AnimationConstants.field_855 + '];\n';
            var1 += 'uniform vec4 _bk[' + AnimationConstants.field_856 * 2 + '];\n';
        }
        var1 += 'varying vec4 _ku;\n';
        var1 += 'varying vec4 _kv;\n';
        var1 += 'varying vec4 _ou;\n';
        if (arg0.isEnabled(EffectType.field_401)) {
            var1 += 'varying float _lu;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec2 _jn=_hl.xy;\n';
        var1 += 'float _pl=_if.x;\n';
        if (arg0.isEnabled(EffectType.field_409)) {
            var1 += 'int _ov=int(_hg.y*3.0);\n';
            var1 += 'mat4 _pm=mat4(';
            var1 += 'vec4(_bi[_ov].xyz,0.0),';
            var1 += 'vec4(_bi[_ov].w,_bi[_ov+1].xy,0.0),';
            var1 += 'vec4(_bi[_ov+1].zw,_bi[_ov+2].x,0.0),';
            var1 += 'vec4(_bi[_ov+2].yzw,1.0));\n';
            var1 += 'vec4 _po=_e*_g*_pm*vec4(_gz.xyz,1.0);\n';
            var1 += '_po.xy+=_bk[int(_hg.w)].xy;\n';
            var1 += '_jn.xy*=_bk[int(_hg.w)].zw;\n';
            var1 += '_pl+=_bk[int(_hg.w)+1].x;\n';
        } else {
            var1 += 'vec4 _po=_e*_g*vec4(_gz.xyz,1.0);\n';
        }
        var1 += '_pl=(_pl*2.0*_pj)/256.0;\n';
        var1 += '_jn.x*=cos(_pl);\n';
        var1 += '_jn.y*=sin(_pl);\n';
        var1 += '_po.xy+=_jn.xy;\n';
        var1 += '_po.z+=_gz.w;\n';
        var1 += 'gl_Position=_c*_po;\n';
        var1 += '_ku=_hc;\n';
        if (arg0.isEnabled(EffectType.field_409)) {
            var1 += '_ku.a+=_bj[int(_hg.z)].a;\n';
            var1 += '_ku.a=clamp(_ku.a,0.0,1.0);\n';
        }
        var1 += '_ku+=_fg;\n';
        var1 += '_kv=_hl;\n';
        var1 += '_kv.x=_if.y;\n';
        var1 += '_kv.y=_if.z;\n';
        var1 += '_ou=_ib;\n';
        if (arg0.isEnabled(EffectType.field_401)) {
            var1 += '_lu=_hg.x;\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 783 obf: bootstrap.sy._nf
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_348);
        var1.push(ShaderElement.field_350);
        var1.push(ShaderElement.field_355);
        var1.push(ShaderElement.field_365);
        if (arg0.isEnabled(EffectType.field_409) || arg0.isEnabled(EffectType.field_401)) {
            var1.push(ShaderElement.field_352);
        }
        var1.push(ShaderElement.field_367);
        var1.push(ShaderElement.field_230);
        var1.push(ShaderElement.field_231);
        var1.push(ShaderElement.field_229);
        var1.push(ShaderElement.field_316);
        if (arg0.isEnabled(EffectType.field_409)) {
            var1.push(ShaderElement.field_248);
            var1.push(ShaderElement.field_249);
            var1.push(ShaderElement.field_250);
        }
        return var1;
    }
}
