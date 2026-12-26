import type { EffectList } from '../../../../../effects/EffectList';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 854 obf: g.fgc.a
// 854 obf: g.fgc
export class ModelBillboardVS {
    private constructor() {}

    // 854 obf: g.fgc._oi
    static method_6448(): string {
        {
            return '';
        }
    }

    // 854 obf: g.fgc._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec4 _gx;\n';
        var1 += 'attribute vec4 _ha;\n';
        var1 += 'attribute vec4 _hi;\n';
        var1 += 'attribute vec4 _hy;\n';
        if (arg0.isEnabled(EffectType.field_8659) || arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'attribute vec4 _he;\n';
        }
        var1 += 'attribute vec4 _ib;\n';
        var1 += 'const float _wi=3.14159265358979323846264;\n';
        var1 += 'uniform mat4 _f;\n';
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat4 _b;\n';
        var1 += 'uniform vec4 _fa;\n';
        if (arg0.isEnabled(EffectType.field_8659)) {
            var1 += 'uniform vec4 _bb[' + 3 * AnimationConstants.MAX_BONECOUNT + '];\n';
            var1 += 'uniform vec4 _bc[' + AnimationConstants.MAX_LABELCOUNT + '];\n';
            var1 += 'uniform vec4 _be[' + AnimationConstants.MAX_BILLBOARDLABELCOUNT * 2 + '];\n';
        }
        var1 += 'varying vec4 _jg;\n';
        var1 += 'varying vec4 _le;\n';
        var1 += 'varying vec4 _nu;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'varying float _md;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec2 _js=_hi.xy;\n';
        var1 += 'float _wk=_ib.x;\n';
        if (arg0.isEnabled(EffectType.field_8659)) {
            var1 += 'int _vt=int(_he.y*3.0);\n';
            var1 += 'mat4 _wm=mat4(';
            var1 += 'vec4(_bb[_vt].xyz,0.0),';
            var1 += 'vec4(_bb[_vt].w,_bb[_vt+1].xy,0.0),';
            var1 += 'vec4(_bb[_vt+1].zw,_bb[_vt+2].x,0.0),';
            var1 += 'vec4(_bb[_vt+2].yzw,1.0));\n';
            var1 += 'vec4 _wn=_d*_f*_wm*vec4(_gx.xyz,1.0);\n';
            var1 += '_wn.xy+=_be[int(_he.w)].xy;\n';
            var1 += '_js.xy*=_be[int(_he.w)].zw;\n';
            var1 += '_wk+=_be[int(_he.w)+1].x;\n';
        } else {
            var1 += 'vec4 _wn=_d*_f*vec4(_gx.xyz,1.0);\n';
        }
        var1 += '_wk=(_wk*2.0*_wi)/256.0;\n';
        var1 += '_js.x*=cos(_wk);\n';
        var1 += '_js.y*=sin(_wk);\n';
        var1 += '_wn.xy+=_js.xy;\n';
        var1 += '_wn.z+=_gx.w;\n';
        var1 += 'gl_Position=_b*_wn;\n';
        var1 += '_jg=_ha;\n';
        if (arg0.isEnabled(EffectType.field_8659)) {
            var1 += '_jg.a+=_bc[int(_he.z)].a;\n';
            var1 += '_jg.a=clamp(_jg.a,0.0,1.0);\n';
        }
        var1 += '_jg+=_fa;\n';
        var1 += '_le=_hi;\n';
        var1 += '_le.x=_ib.y;\n';
        var1 += '_le.y=_ib.z;\n';
        var1 += '_nu=_hy;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += '_md=_he.x;\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 854 obf: g.fgc._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_8635);
        var1.push(ShaderElement.uTextureAtlas);
        var1.push(ShaderElement.field_8649);
        if (arg0.isEnabled(EffectType.field_8659) || arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1.push(ShaderElement.field_8637);
        }
        var1.push(ShaderElement.field_8651);
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uModelMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        var1.push(ShaderElement.field_8604);
        if (arg0.isEnabled(EffectType.field_8659)) {
            var1.push(ShaderElement.uBoneTransforms);
            var1.push(ShaderElement.uLabelDeltas);
            var1.push(ShaderElement.uBillboardLabelTransforms);
        }
        return var1;
    }
}
