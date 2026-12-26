import type { EffectList } from '../../../../../effects/EffectList';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 789 obf: e.eeg.a
// 789 obf: e.eeg
export class ModelBillboardVS {
    private constructor() {}

    // 789 obf: e.eeg._oi
    static method_5317(): string {
        {
            return '';
        }
    }

    // 789 obf: e.eeg._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec4 _he;\n';
        var1 += 'attribute vec4 _hg;\n';
        var1 += 'attribute vec4 _hp;\n';
        var1 += 'attribute vec4 _id;\n';
        if (arg0.isEnabled(EffectType.field_6993) || arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'attribute vec4 _hj;\n';
        }
        var1 += 'attribute vec4 _ih;\n';
        var1 += 'const float _xa=3.14159265358979323846264;\n';
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform mat4 _b;\n';
        var1 += 'uniform vec4 _fi;\n';
        if (arg0.isEnabled(EffectType.field_6993)) {
            var1 += 'uniform vec4 _be[' + 3 * AnimationConstants.MAX_BONECOUNT + '];\n';
            var1 += 'uniform vec4 _bg[' + AnimationConstants.MAX_LABELCOUNT + '];\n';
            var1 += 'uniform vec4 _bi[' + AnimationConstants.MAX_BILLBOARDLABELCOUNT * 2 + '];\n';
        }
        var1 += 'varying vec4 _jn;\n';
        var1 += 'varying vec4 _lo;\n';
        var1 += 'varying vec4 _oi;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'varying float _mn;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec2 _jz=_hp.xy;\n';
        var1 += 'float _xb=_ih.x;\n';
        if (arg0.isEnabled(EffectType.field_6993)) {
            var1 += 'int _wo=int(_hj.y*3.0);\n';
            var1 += 'mat4 _xd=mat4(';
            var1 += 'vec4(_be[_wo].xyz,0.0),';
            var1 += 'vec4(_be[_wo].w,_be[_wo+1].xy,0.0),';
            var1 += 'vec4(_be[_wo+1].zw,_be[_wo+2].x,0.0),';
            var1 += 'vec4(_be[_wo+2].yzw,1.0));\n';
            var1 += 'vec4 _xf=_c*_d*_xd*vec4(_he.xyz,1.0);\n';
            var1 += '_xf.xy+=_bi[int(_hj.w)].xy;\n';
            var1 += '_jz.xy*=_bi[int(_hj.w)].zw;\n';
            var1 += '_xb+=_bi[int(_hj.w)+1].x;\n';
        } else {
            var1 += 'vec4 _xf=_c*_d*vec4(_he.xyz,1.0);\n';
        }
        var1 += '_xb=(_xb*2.0*_xa)/256.0;\n';
        var1 += '_jz.x*=cos(_xb);\n';
        var1 += '_jz.y*=sin(_xb);\n';
        var1 += '_xf.xy+=_jz.xy;\n';
        var1 += '_xf.z+=_he.w;\n';
        var1 += 'gl_Position=_b*_xf;\n';
        var1 += '_jn=_hg;\n';
        if (arg0.isEnabled(EffectType.field_6993)) {
            var1 += '_jn.a+=_bg[int(_hj.z)].a;\n';
            var1 += '_jn.a=clamp(_jn.a,0.0,1.0);\n';
        }
        var1 += '_jn+=_fi;\n';
        var1 += '_lo=_hp;\n';
        var1 += '_lo.x=_ih.y;\n';
        var1 += '_lo.y=_ih.z;\n';
        var1 += '_oi=_id;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += '_mn=_hj.x;\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 789 obf: e.eeg._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_7103);
        var1.push(ShaderElement.uTextureAtlas);
        var1.push(ShaderElement.field_7117);
        if (arg0.isEnabled(EffectType.field_6993) || arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1.push(ShaderElement.field_7105);
        }
        var1.push(ShaderElement.field_7119);
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uModelMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        var1.push(ShaderElement.field_7072);
        if (arg0.isEnabled(EffectType.field_6993)) {
            var1.push(ShaderElement.uBoneTransforms);
            var1.push(ShaderElement.uLabelDeltas);
            var1.push(ShaderElement.uBillboardLabelTransforms);
        }
        return var1;
    }
}
