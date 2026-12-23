// 858 f.dpu, g.fmx, bootstrap.bvt (module 15)
import type { EffectList } from '../../../effects/EffectList';
import { TextureAtlasLookupMode } from './TextureAtlasLookupMode';
import { EffectType } from '../../../effects/EffectType';

export class TextureAtlasLookup {
    static member289(c: number) {
        a = c;
    }

    static member290() {
        return a;
    }

    static getSource(d: EffectList, lookupMode?: number) {
        let e = '\n';
        e += '#extension GL_OES_standard_derivatives : enable\n';
        e += 'const float _tt=' + a.toFixed(3) + ';\n';
        e += 'float linearstep(float value0, float value1, float _ua) {\n';
        e += '\treturn (clamp(_ua,value0,value1)-value0)/(value1-value0);\n';
        e += '}\n';
        e += 'float getMipMapLevel(vec2 _uc) {\n';
        e += '\tvec2 dx = dFdx(_uc);\n';
        e += '\tvec2 dy = dFdy(_uc);\n';
        e += '\tfloat deltaMaxSqr = max(dot(dx,dx),dot(dy,dy));\n';
        e += '\treturn 0.5 * log2(max(deltaMaxSqr, 1.0));\n';
        e += '}\n';
        e += 'float getLevelBiasScaler(vec2 uv, float _jx) {\n';
        e += '\tfloat _ul=0.0;\n';
        e += '\t_ul+=1.0-linearstep(0.0, _jx, uv.x);\n';
        e += '\t_ul+=1.0-linearstep(0.0, _jx, uv.y);\n';
        e += '\t_ul+=linearstep(1.0-_jx, 1.0, uv.x);\n';
        e += '\t_ul+=linearstep(1.0-_jx, 1.0, uv.y);\n';
        e += '\treturn 1.0+clamp(_ul,0.0,1.0);\n';
        e += '}\n';
        if (lookupMode === TextureAtlasLookupMode.CLAMP) {
            e +=
                'vec3 wrapTexCoords(float inU, float inV, float inSlotX, float inSlotY, float atlasCellSize, float atlasTexelSize, float texelSize) {\n';
            e += '\tfloat halfTexelSize = 0.5/texelSize;\n';
            e += '\tvec2 _uw = vec2(1,1);\n';
            e += '\tvec2 _ux = vec2(halfTexelSize,halfTexelSize);\n';
            e += '\tvec2 uv = clamp(vec2(inU, inV), _ux, _uw - _ux);\n';
            e += '\tfloat _uy=getLevelBiasScaler(uv,halfTexelSize*2.0);\n';
            e += '\tuv = vec2(inSlotX, inSlotY) * vec2(atlasTexelSize,atlasTexelSize) + uv * vec2(texelSize,texelSize);\n';
            e += '\tfloat _uz = getMipMapLevel(uv)*_uy;\n';
            e += '\treturn vec3(uv.xy/atlasCellSize, _uz);\n';
            e += '}\n';
        } else if (lookupMode === TextureAtlasLookupMode.REPEAT) {
            e +=
                'vec3 wrapTexCoords(float inU, float inV, float inSlotX, float inSlotY, float atlasCellSize, float atlasTexelSize, float texelSize) {\n';
            e += '\tvec2 _uw = vec2(1,1);\n';
            e += '\tvec2 uv = mod(vec2(inU, inV), _uw);\n';
            e += '\tfloat _uy=getLevelBiasScaler(uv,2.0/texelSize);\n';
            e += '\tuv = vec2(inSlotX, inSlotY) * vec2(atlasTexelSize,atlasTexelSize) + uv * vec2(texelSize,texelSize);\n';
            e += '\tfloat _uz = getMipMapLevel(uv)*_uy;\n';
            e += '\treturn vec3(uv.xy/atlasCellSize, _uz);\n';
            e += '}\n';
        } else {
            e += 'varying vec4 vSamplerWrap;\n';
            e +=
                'vec3 wrapTexCoords(float inU, float inV, float inSlotX, float inSlotY, float atlasCellSize, float atlasTexelSize, float texelSize) {\n';
            e += '\tfloat halfTexelSize = 0.5/texelSize;\n';
            e += '\tvec2 _uw = vec2(1,1);\n';
            e += '\tvec2 _va = vec2(0.5,0.5);\n';
            e += '\tvec2 _vb = vec2(2.0,2.0);\n';
            e += '\tvec2 _ux = vec2(halfTexelSize,halfTexelSize);\n';
            e += '\tvec2 uv = vec2(inU, inV);\n';
            e += '\tvec2 _vc = clamp(uv, _ux, _uw - _ux);\n';
            e += '\tvec2 _vd = mod(uv, _uw);\n';
            e += '\tvec2 _vf = uv - _vb * floor(_va * uv);\n';
            e += '\tvec2 _vh = _uw - abs(_uw - _vf);\n';
            e += '\tuv = vSamplerWrap.xy * _vc + vSamplerWrap.zw * _vd + (_uw - vSamplerWrap.xy - vSamplerWrap.zw) * _vh;\n';
            e += '\tfloat _uy=getLevelBiasScaler(uv,halfTexelSize*4.0);\n';
            e += '\tuv = vec2(inSlotX, inSlotY) * vec2(atlasTexelSize,atlasTexelSize) + uv * vec2(texelSize,texelSize);\n';
            e += '\tfloat _uz = getMipMapLevel(uv)*_uy;\n';
            e += '\treturn vec3(uv.xy/atlasCellSize, _uz);\n';
            e += '}\n';
        }
        if (d.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            e +=
                'vec4 getTexelBias(vec4 textureMeta, sampler2D atlasPrimary, sampler2D atlasSecondary, float atlasType, vec3 atlasMetaPrimary, vec3 atlasMetaSecondary, float _vk) {\n';
        } else {
            e += 'vec4 getTexelBias(vec4 textureMeta, sampler2D atlasPrimary, vec3 atlasMetaPrimary, float _vk) {\n';
        }
        e += '\tfloat slotId=textureMeta.z;\n';
        e += '\tfloat texelSize=textureMeta.w;\n';
        e += '\tfloat atlasColumns;\n';
        e += '\tfloat atlasTexelSize;\n';
        e += '\tfloat atlasCellSize;\n';
        if (d.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            e += '\tif (atlasType>0.5) {\n';
            e += '\t\tatlasColumns=atlasMetaSecondary.x;\n';
            e += '\t\tatlasTexelSize=atlasMetaSecondary.y;\n';
            e += '\t\tatlasCellSize=atlasMetaSecondary.z;\n';
            e += '\t}\n';
            e += '\telse {\n';
            e += '\t\tatlasColumns=atlasMetaPrimary.x;\n';
            e += '\t\tatlasTexelSize=atlasMetaPrimary.y;\n';
            e += '\t\tatlasCellSize=atlasMetaPrimary.z;\n';
            e += '\t}\n';
        } else {
            e += '\tatlasColumns=atlasMetaPrimary.x;\n';
            e += '\tatlasTexelSize=atlasMetaPrimary.y;\n';
            e += '\tatlasCellSize=atlasMetaPrimary.z;\n';
        }
        // Perspective interpolation can move a constant integer slot by more than
        // 0.01 at high atlas indices. Recover the nearest slot before splitting X/Y.
        e += '\tslotId=floor(slotId+0.5);\n';
        e += '\tfloat slotX=mod(slotId,atlasColumns);\n';
        e += '\tfloat slotY=floor(slotId/atlasColumns);\n';
        e += '\tvec3 wrappedUV=wrapTexCoords(textureMeta.s,textureMeta.t,slotX,slotY,atlasCellSize,atlasTexelSize,texelSize);\n';
        // A tile has one cell of padding. Coarser levels can blend in another tile.
        e += '\tfloat mipBias=min(-wrappedUV.z*_vk,log2(atlasTexelSize)-getMipMapLevel(wrappedUV.xy*atlasCellSize));\n';
        if (d.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            e += '\tif (atlasType>0.5) {\n';
            e += '   \treturn texture2D(atlasSecondary,wrappedUV.xy,mipBias);\n';
            e += '\t} else {\n';
            e += '   \treturn texture2D(atlasPrimary,wrappedUV.xy,mipBias);\n';
            e += '\t}\n';
        } else {
            e += '\treturn texture2D(atlasPrimary,wrappedUV.xy,mipBias);\n';
        }
        e += '}\n';
        if (d.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            e +=
                'vec4 getTexel(vec4 textureMeta, sampler2D atlasPrimary, sampler2D atlasSecondary, float atlasType, vec3 atlasMetaPrimary, vec3 atlasMetaSecondary) {\n';
            e +=
                '\treturn getTexelBias(textureMeta, atlasPrimary, atlasSecondary, atlasType, atlasMetaPrimary, atlasMetaSecondary, _tt);\n';
            e += '}\n';
        } else {
            e += 'vec4 getTexel(vec4 textureMeta, sampler2D atlasPrimary, vec3 atlasMetaPrimary) {\n';
            e += '\treturn getTexelBias(textureMeta, atlasPrimary, atlasMetaPrimary, _tt);\n';
            e += '}\n';
        }
        return e;
    }
}
let a = 0.5;
