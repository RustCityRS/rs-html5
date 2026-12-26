import type { EffectList } from '../../../../../effects/EffectList';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 858 obf: bootstrap.zc.a
// 858 obf: bootstrap.zc
export class ModelBillboardVS {
    private constructor() {}

    // 858 obf: bootstrap.zc._mz
    static method_86(): string {
        {
            return '';
        }
    }

    // 858 obf: bootstrap.zc._nc
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec4 _hl;\n';
        var1 += 'attribute vec4 _ho;\n';
        var1 += 'attribute vec4 _hx;\n';
        var1 += 'attribute vec4 _in;\n';
        if (arg0.isEnabled(EffectType.field_213) || arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'attribute vec4 _hs;\n';
        }
        var1 += 'attribute vec4 _ip;\n';
        var1 += 'const float _pp=3.14159265358979323846264;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform vec4 _fo;\n';
        if (arg0.isEnabled(EffectType.field_213)) {
            var1 += 'uniform vec4 _bg[' + 3 * AnimationConstants.MAX_BONECOUNT + '];\n';
            var1 += 'uniform vec4 _bi[' + AnimationConstants.MAX_LABELCOUNT + '];\n';
            var1 += 'uniform vec4 _bk[' + AnimationConstants.MAX_BILLBOARDLABELCOUNT * 2 + '];\n';
        }
        var1 += 'varying vec4 _la;\n';
        var1 += 'varying vec4 _lb;\n';
        var1 += 'varying vec4 _ox;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'varying float _ly;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec2 _jx=_hx.xy;\n';
        var1 += 'float _pq=_ip.x;\n';
        if (arg0.isEnabled(EffectType.field_213)) {
            var1 += 'int _oz=int(_hs.y*3.0);\n';
            var1 += 'mat4 _pr=mat4(';
            var1 += 'vec4(_bg[_oz].xyz,0.0),';
            var1 += 'vec4(_bg[_oz].w,_bg[_oz+1].xy,0.0),';
            var1 += 'vec4(_bg[_oz+1].zw,_bg[_oz+2].x,0.0),';
            var1 += 'vec4(_bg[_oz+2].yzw,1.0));\n';
            var1 += 'vec4 _ps=_d*_e*_pr*vec4(_hl.xyz,1.0);\n';
            var1 += '_ps.xy+=_bk[int(_hs.w)].xy;\n';
            var1 += '_jx.xy*=_bk[int(_hs.w)].zw;\n';
            var1 += '_pq+=_bk[int(_hs.w)+1].x;\n';
        } else {
            var1 += 'vec4 _ps=_d*_e*vec4(_hl.xyz,1.0);\n';
        }
        var1 += '_pq=(_pq*2.0*_pp)/256.0;\n';
        var1 += '_jx.x*=cos(_pq);\n';
        var1 += '_jx.y*=sin(_pq);\n';
        var1 += '_ps.xy+=_jx.xy;\n';
        var1 += '_ps.z+=_hl.w;\n';
        var1 += 'gl_Position=_c*_ps;\n';
        var1 += '_la=_ho;\n';
        if (arg0.isEnabled(EffectType.field_213)) {
            var1 += '_la.a+=_bi[int(_hs.z)].a;\n';
            var1 += '_la.a=clamp(_la.a,0.0,1.0);\n';
        }
        var1 += '_la+=_fo;\n';
        var1 += '_lb=_hx;\n';
        var1 += '_lb.x=_ip.y;\n';
        var1 += '_lb.y=_ip.z;\n';
        var1 += '_ox=_in;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += '_ly=_hs.x;\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 858 obf: bootstrap.zc._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_189);
        var1.push(ShaderElement.uTextureAtlas);
        var1.push(ShaderElement.field_203);
        if (arg0.isEnabled(EffectType.field_213) || arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1.push(ShaderElement.field_191);
        }
        var1.push(ShaderElement.field_205);
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uModelMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        var1.push(ShaderElement.field_158);
        if (arg0.isEnabled(EffectType.field_213)) {
            var1.push(ShaderElement.uBoneTransforms);
            var1.push(ShaderElement.uLabelDeltas);
            var1.push(ShaderElement.uBillboardLabelTransforms);
        }
        return var1;
    }
}
