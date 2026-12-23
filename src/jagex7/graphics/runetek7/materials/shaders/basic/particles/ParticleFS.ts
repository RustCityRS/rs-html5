// 858 f.dzg, g.fdt, bootstrap.bvu (module 62)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';
import { DistanceFog } from '../../shared/DistanceFog';
import { ShaderElement } from '../../ShaderElement';

export class ParticleFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = '';
        c += 'precision mediump float;\n';
        c += 'varying vec4 vVertexAlbedo;\n';
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += 'varying vec4 vTextureMeta;\n';
            c += 'varying float vTextureAtlasType;\n';
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += 'uniform sampler2D uTextureAtlasPrimary;\n';
            c += 'uniform vec3 uAtlasMetaPrimary;\n';
            if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                c += 'uniform sampler2D uTextureAtlasSecondary;\n';
                c += 'uniform vec3 uAtlasMetaSecondary;\n';
            }
        }
        if (!b.isEnabled(EffectType.member117) && b.isEnabled(EffectType.DISTANCE_FOG)) {
            c += 'uniform vec4 uFogColour;\n';
            c += 'uniform float uFogFar;\n';
            c += 'uniform float uFogNear;\n';
        }
        if (b.isEnabled(EffectType.ALPHA_ENABLED)) {
            c += 'uniform float uAlphaTestThreshold;\n';
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += TextureAtlasLookup.getSource(b, TextureAtlasLookupMode.CLAMP);
        }
        if (b.isEnabled(EffectType.DISTANCE_FOG)) {
            c += DistanceFog.getSource(b);
        }
        c += 'void main(void) {\n';
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                c +=
                    'vec4 texelColour=getTexel(vTextureMeta,uTextureAtlasPrimary,uTextureAtlasSecondary,vTextureAtlasType,uAtlasMetaPrimary,uAtlasMetaSecondary);\n';
            } else {
                c += 'vec4 texelColour=getTexel(vTextureMeta,uTextureAtlasPrimary,uAtlasMetaPrimary);\n';
            }
            c += 'vec4 result=vVertexAlbedo*clamp(texelColour,0.0,1.0);\n';
        } else {
            c += 'vec4 result=vVertexAlbedo;\n';
        }
        if (b.isEnabled(EffectType.ALPHA_ENABLED)) {
            c += 'if (result.a<=uAlphaTestThreshold) {\n';
            c += '\tdiscard;\n';
            c += '\treturn;\n';
            c += '}\n';
        }
        if (!b.isEnabled(EffectType.member117) && b.isEnabled(EffectType.DISTANCE_FOG)) {
            c += 'result=FogBasedOnDistance(result,uFogColour,uFogNear,uFogFar);\n';
        }
        if (b.isEnabled(EffectType.member117)) {
            c += 'result.rgb=vec3(1.0, 1.0, 1.0);\n';
        }
        c += 'gl_FragColor=result;\n';
        c += '}';
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c.push(ShaderElement.uTextureAtlasPrimary);
            c.push(ShaderElement.uAtlasMetaPrimary);
            if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                c.push(ShaderElement.uTextureAtlasSecondary);
                c.push(ShaderElement.uAtlasMetaSecondary);
            }
        }
        if (!b.isEnabled(EffectType.member117) && b.isEnabled(EffectType.DISTANCE_FOG)) {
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
