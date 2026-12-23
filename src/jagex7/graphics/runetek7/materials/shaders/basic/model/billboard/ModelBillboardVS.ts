// 858 f.eeg, g.fgc, bootstrap.zc (module 53)
import type { ShaderInput } from '../../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../../effects/EffectList';
import { EffectType } from '../../../../../effects/EffectType';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { ShaderElement } from '../../../ShaderElement';

export class ModelBillboardVS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = '';
        c += 'attribute vec4 aVertexPosition;\n';
        c += 'attribute vec4 _ho;\n';
        c += 'attribute vec4 _hx;\n';
        c += 'attribute vec4 _in;\n';
        if (b.isEnabled(EffectType.member105) || b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            c += 'attribute vec4 _hs;\n';
        }
        c += 'attribute vec4 _ip;\n';
        c += 'const float PI=3.14159265358979323846264;\n';
        c += 'uniform mat4 uModelMatrix;\n';
        c += 'uniform mat4 uViewMatrix;\n';
        c += 'uniform mat4 uProjectionMatrix;\n';
        c += 'uniform vec4 _fo;\n';
        if (b.isEnabled(EffectType.member105)) {
            c += 'uniform vec4 uBoneTransforms[' + 3 * AnimationConstants.MAX_BONECOUNT + '];\n';
            c += 'uniform vec4 uLabelDeltas[' + AnimationConstants.MAX_LABELCOUNT + '];\n';
            c += 'uniform vec4 uBillboardLabelTransforms[' + AnimationConstants.MAX_BILLBOARDLABELCOUNT * 2 + '];\n';
        }
        c += 'varying vec4 vVertexAlbedo;\n';
        c += 'varying vec4 vTextureMeta;\n';
        c += 'varying vec4 vSamplerWrap;\n';
        if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            c += 'varying float vTextureAtlasType;\n';
        }
        c += 'void main(void) {\n';
        c += 'vec2 _jx=_hx.xy;\n';
        c += 'float _pq=_ip.x;\n';
        if (b.isEnabled(EffectType.member105)) {
            c += 'int boneId=int(_hs.y*3.0);\n';
            c += 'mat4 boneMatrix=mat4(';
            c += 'vec4(uBoneTransforms[boneId].xyz,0.0),';
            c += 'vec4(uBoneTransforms[boneId].w,uBoneTransforms[boneId+1].xy,0.0),';
            c += 'vec4(uBoneTransforms[boneId+1].zw,uBoneTransforms[boneId+2].x,0.0),';
            c += 'vec4(uBoneTransforms[boneId+2].yzw,1.0));\n';
            c += 'vec4 worldPosition=uViewMatrix*uModelMatrix*boneMatrix*vec4(aVertexPosition.xyz,1.0);\n';
            c += 'worldPosition.xy+=uBillboardLabelTransforms[int(_hs.w)].xy;\n';
            c += '_jx.xy*=uBillboardLabelTransforms[int(_hs.w)].zw;\n';
            c += '_pq+=uBillboardLabelTransforms[int(_hs.w)+1].x;\n';
        } else {
            c += 'vec4 worldPosition=uViewMatrix*uModelMatrix*vec4(aVertexPosition.xyz,1.0);\n';
        }
        c += '_pq=(_pq*2.0*PI)/256.0;\n';
        c += '_jx.x*=cos(_pq);\n';
        c += '_jx.y*=sin(_pq);\n';
        c += 'worldPosition.xy+=_jx.xy;\n';
        c += 'worldPosition.z+=aVertexPosition.w;\n';
        c += 'gl_Position=uProjectionMatrix*worldPosition;\n';
        c += 'vVertexAlbedo=_ho;\n';
        if (b.isEnabled(EffectType.member105)) {
            c += 'vVertexAlbedo.a+=uLabelDeltas[int(_hs.z)].a;\n';
            c += 'vVertexAlbedo.a=clamp(vVertexAlbedo.a,0.0,1.0);\n';
        }
        c += 'vVertexAlbedo+=_fo;\n';
        c += 'vTextureMeta=_hx;\n';
        c += 'vTextureMeta.x=_ip.y;\n';
        c += 'vTextureMeta.y=_ip.z;\n';
        c += 'vSamplerWrap=_in;\n';
        if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            c += 'vTextureAtlasType=_hs.x;\n';
        }
        c += '}\n';
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.aVertexPosition);
        c.push(ShaderElement.member265);
        c.push(ShaderElement.uTextureAtlas);
        c.push(ShaderElement.member280);
        if (b.isEnabled(EffectType.member105) || b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            c.push(ShaderElement.member267);
        }
        c.push(ShaderElement.member282);
        c.push(ShaderElement.uViewMatrix);
        c.push(ShaderElement.uModelMatrix);
        c.push(ShaderElement.uProjectionMatrix);
        c.push(ShaderElement.member230);
        if (b.isEnabled(EffectType.member105)) {
            c.push(ShaderElement.uBoneTransforms);
            c.push(ShaderElement.uLabelDeltas);
            c.push(ShaderElement.uBillboardLabelTransforms);
        }
        return c;
    }
}
