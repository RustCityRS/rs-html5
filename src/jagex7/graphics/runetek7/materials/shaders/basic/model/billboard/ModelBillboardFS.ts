// 858 f.dpr, g.ewv, bootstrap.wj (module 16)
import type { ShaderInput } from '../../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../../effects/EffectList';
import { EffectType } from '../../../../../effects/EffectType';
import { TextureAtlasLookup } from '../../../shared/TextureAtlasLookup';
import { DistanceFog } from '../../../shared/DistanceFog';
import { ShaderElement } from '../../../ShaderElement';

export class ModelBillboardFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = '';
        c += 'precision mediump float;\n';
        c += 'varying vec4 vVertexAlbedo;\n';
        c += 'varying vec4 vTextureMeta;\n';
        if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            c += 'varying float vTextureAtlasType;\n';
        }
        c += 'uniform sampler2D uTextureAtlasPrimary;\n';
        c += 'uniform vec3 uAtlasMetaPrimary;\n';
        if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            c += 'uniform sampler2D uTextureAtlasSecondary;\n';
            c += 'uniform vec3 uAtlasMetaSecondary;\n';
        }
        if (b.isEnabled(EffectType.DISTANCE_FOG)) {
            c += 'uniform vec4 uFogColour;\n';
            c += 'uniform float uFogFar;\n';
            c += 'uniform float uFogNear;\n';
        }
        if (b.isEnabled(EffectType.ALPHA_ENABLED)) {
            c += 'uniform float uAlphaTestThreshold;\n';
        }
        c += TextureAtlasLookup.getSource(b);
        if (b.isEnabled(EffectType.DISTANCE_FOG)) {
            c += DistanceFog.getSource(b);
        }
        c += 'void main(void) {\n';
        if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            c +=
                'vec4 _lj=getTexel(vTextureMeta,uTextureAtlasPrimary,uTextureAtlasSecondary,vTextureAtlasType,uAtlasMetaPrimary,uAtlasMetaSecondary);\n';
        } else {
            c += 'vec4 _lj=getTexel(vTextureMeta,uTextureAtlasPrimary,uAtlasMetaPrimary);\n';
        }
        c += 'vec4 result=_lj*vVertexAlbedo;\n';
        if (b.isEnabled(EffectType.ALPHA_ENABLED)) {
            c += 'if (result.a<=uAlphaTestThreshold) {\n';
            c += '\tdiscard;\n';
            c += '\treturn;\n';
            c += '}\n';
            c += 'else result.a=1.0;\n';
        } else if (b.isEnabled(EffectType.member122)) {
            c += 'if (result.a<=0.0) {\n';
            c += '\tdiscard;\n';
            c += '\treturn;\n';
            c += '}\n';
        }
        if (b.isEnabled(EffectType.member117)) {
            c += 'result.rgb=vec3(1.0,1.0,1.0);\n';
        } else if (b.isEnabled(EffectType.DISTANCE_FOG)) {
            c += 'result=FogBasedOnDistance(result,uFogColour,uFogNear,uFogFar);\n';
        }
        c += 'gl_FragColor=result;\n';
        c += '}\n';
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.uTextureAtlasPrimary);
        c.push(ShaderElement.uAtlasMetaPrimary);
        if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            c.push(ShaderElement.uTextureAtlasSecondary);
            c.push(ShaderElement.uAtlasMetaSecondary);
        }
        if (b.isEnabled(EffectType.DISTANCE_FOG)) {
            c.push(ShaderElement.uFogColour);
            c.push(ShaderElement.uFogFar);
            c.push(ShaderElement.uFogNear);
        }
        if (b.isEnabled(EffectType.ALPHA_ENABLED)) {
            c.push(ShaderElement.uAlphaTestThreshold);
        }
        return c;
    }
}
