// 858 f.ejr, g.fjc, bootstrap.bbg (module 33)
import type { ShaderInput } from '../../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../../effects/EffectList';
import { EffectType } from '../../../../../effects/EffectType';
import { LightScatteringEffectShader } from '../../../effects/lightscattering/LightScatteringEffectShader';
import { PointLightConstants } from '../../../../../lighting/PointLightConstants';
import { UnpackRGBAUtils } from '../../../../../../shaderlib/utils/UnpackRGBAUtils';
import { UnpackUtils } from '../../../../../../shaderlib/utils/UnpackUtils';
import { TextureAtlasLookup } from '../../../shared/TextureAtlasLookup';
import { ShadowMapFiltering } from '../../../shared/ShadowMapFiltering';
import { DistanceFog } from '../../../shared/DistanceFog';
import { ShaderElement } from '../../../ShaderElement';

export class ModelGeometryFS {
    static member283() {
        return '';
    }

    static getSource(d: EffectList) {
        let e = '';
        e += 'precision mediump float;\n';
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            (d.isEnabled(EffectType.POINT_LIGHTING) || d.isEnabled(EffectType.member101))
        ) {
            e += 'varying vec4 vVertexPosition;\n';
        }
        if (d.isEnabled(EffectType.member109)) {
            e += 'varying vec4 vVertexAlbedo;\n';
        }
        let g = false;
        if (d.isEnabled(EffectType.TEXTURE_ATLAS)) {
            e += 'varying vec4 vTextureMeta;\n';
            if (d.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                g = true;
            }
        }
        if (d.isEnabled(EffectType.member96)) {
            e += 'varying vec4 _lc;\n';
        } else if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            (d.isEnabled(EffectType.member89) || d.isEnabled(EffectType.ENVIRONMENT_CUBE))
        ) {
            e += 'varying vec3 _lc;\n';
        }
        let i = false;
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            d.isEnabled(EffectType.member89) &&
            d.isEnabled(EffectType.SPECULAR_LIGHTING)
        ) {
            i = true;
        }
        let h = false;
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            d.isEnabled(EffectType.SHADOW_MAP)
        ) {
            e += 'varying vec4 _le;\n';
            h = true;
        }
        if (g || i || h) {
            e += 'varying vec3 _lg;\n';
        }
        if (d.isEnabled(EffectType.LIGHT_SCATTERING)) {
            e += LightScatteringEffectShader.buildVaryings(d);
        }
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            d.isEnabled(EffectType.member89)
        ) {
            e += 'uniform vec3 _m;\n';
            e += 'uniform vec3 _o;\n';
            e += 'uniform vec3 _p;\n';
            e += 'uniform vec3 _r;\n';
            if (d.isEnabled(EffectType.POINT_LIGHTING)) {
                e += 'uniform vec4 uPointLightPositions[' + PointLightConstants.MAX_MODEL_POINTLIGHTS + '];\n';
                e += 'uniform int uPointLightColours[' + PointLightConstants.MAX_MODEL_POINTLIGHTS + '];\n';
                e += 'uniform float uPointLightCount;\n';
            }
        }
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            (d.isEnabled(EffectType.SPECULAR_LIGHTING) || d.isEnabled(EffectType.ENVIRONMENT_CUBE))
        ) {
            e += 'uniform vec3 _fj;\n';
        }
        if (d.isEnabled(EffectType.TEXTURE_ATLAS)) {
            e += 'uniform sampler2D uTextureAtlasPrimary;\n';
            e += 'uniform vec3 uAtlasMetaPrimary;\n';
            if (d.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                e += 'uniform sampler2D uTextureAtlasSecondary;\n';
                e += 'uniform vec3 uAtlasMetaSecondary;\n';
            }
        }
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            d.isEnabled(EffectType.SHADOW_MAP)
        ) {
            e += 'uniform sampler2D _bp;\n';
            e += 'uniform float _bm;\n';
            e += 'uniform vec4 _bq;\n';
        }
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            d.isEnabled(EffectType.DISTANCE_FOG)
        ) {
            e += 'uniform vec4 uFogColour;\n';
            e += 'uniform float uFogFar;\n';
            e += 'uniform float uFogNear;\n';
        }
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            d.isEnabled(EffectType.member101)
        ) {
            e += 'uniform vec4 _ei;\n';
            e += 'uniform float _ek;\n';
            e += 'uniform float _em;\n';
        }
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            d.isEnabled(EffectType.ENVIRONMENT_CUBE)
        ) {
            e += 'uniform samplerCube _da;\n';
        }
        if (d.isEnabled(EffectType.member102)) {
            e += 'uniform vec4 _eu;\n';
        }
        if (d.isEnabled(EffectType.ALPHA_ENABLED)) {
            e += 'uniform float uAlphaTestThreshold;\n';
        }
        e += UnpackRGBAUtils.getSource(d);
        e += UnpackUtils.getSource(d);
        if (d.isEnabled(EffectType.TEXTURE_ATLAS)) {
            e += TextureAtlasLookup.getSource(d);
        }
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            d.isEnabled(EffectType.SHADOW_MAP)
        ) {
            e += ShadowMapFiltering.getSource(d);
        }
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            d.isEnabled(EffectType.DISTANCE_FOG)
        ) {
            e += DistanceFog.getSource(d);
        }
        if (d.isEnabled(EffectType.LIGHT_SCATTERING)) {
            e += LightScatteringEffectShader.buildFSFunctions(d);
        }
        e += 'void main(void) {\n';
        if (d.isEnabled(EffectType.member102)) {
            e += 'float _li=_rt(gl_FragCoord.xy,_eu.xy);\n';
            e += 'if (_li<_eu.z && (1.0/gl_FragCoord.w)<_eu.w) {\n';
            e += '\tdiscard;\n';
            e += '\treturn;\n';
            e += '}\n';
        }
        if (d.isEnabled(EffectType.TEXTURE_ATLAS)) {
            if (d.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                e +=
                    'vec4 _lj=getTexel(vTextureMeta,uTextureAtlasPrimary,uTextureAtlasSecondary,_lg.x,uAtlasMetaPrimary,uAtlasMetaSecondary);\n';
            } else {
                e += 'vec4 _lj=getTexel(vTextureMeta,uTextureAtlasPrimary,uAtlasMetaPrimary);\n';
            }
            if (d.isEnabled(EffectType.member109)) {
                e += 'vec4 result=_lj*vVertexAlbedo;\n';
            } else {
                e += 'vec4 result=_lj;\n';
            }
        } else if (d.isEnabled(EffectType.member109)) {
            e += 'vec4 result=vVertexAlbedo;\n';
        } else {
            e += 'vec4 result=vec4(0.0,0.0,0.0,1.0);\n';
        }
        if (!d.isEnabled(EffectType.member117) && !d.isEnabled(EffectType.member110) && !d.isEnabled(EffectType.member96)) {
            if (d.isEnabled(EffectType.member89) || d.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                e += 'vec3 _lk=normalize(_lc.xyz);\n';
            }
            if (d.isEnabled(EffectType.member89)) {
                e += 'float _lm=dot(_lk,_o);\n';
                e += 'vec3 _ln=_m+_p*clamp(_lm,0.0,1.0)+_r*clamp(_lm,-1.0,0.0);\n';
                if (d.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    e += 'vec3 _lp=reflect(-_o,_lk);\n';
                    e += 'float _lr=pow(max(dot(_lp,-_fj),0.0),_lg.y)*result.a;\n';
                    e += 'vec3 _ls=_lr*_p;\n';
                    if (d.isEnabled(EffectType.member109)) {
                        e += 'result.a=vVertexAlbedo.a;\n';
                    }
                } else {
                    e += 'vec3 _ls=vec3(0.0,0.0,0.0);\n';
                }
                if (d.isEnabled(EffectType.POINT_LIGHTING)) {
                    if (c.length === 0) {
                        a(PointLightConstants.MAX_MODEL_POINTLIGHTS);
                    }
                    e += c;
                }
            } else {
                e += 'vec3 _ln=vec3(1.0,1.0,1.0);\n';
            }
            if (d.isEnabled(EffectType.SHADOW_MAP)) {
                e += 'float shadowFactor=_kp(_le,_bp,_bm,_bq,_lg.z);\n';
            } else {
                e += 'float shadowFactor=1.0;\n';
            }
            if (d.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                e += 'vec3 _lu=reflect(-_fj,-_lk);\n';
                e += '_lu.x=-_lu.x;\n';
                e += '_lu.y=-_lu.y;\n';
                e += 'result.rgb=textureCube(_da,_lu).rgb*result.a+result.rgb*(1.0-result.a);\n';
                if (d.isEnabled(EffectType.member109)) {
                    e += 'result.a=vVertexAlbedo.a;\n';
                }
            }
        }
        if (d.isEnabled(EffectType.member109) && d.isEnabled(EffectType.member123)) {
            e += 'result.a=vVertexAlbedo.a;\n';
        }
        if (d.isEnabled(EffectType.ALPHA_ENABLED)) {
            e += 'if (result.a<=uAlphaTestThreshold) {\n';
            e += '\tdiscard;\n';
            e += '\treturn;\n';
            e += '}\n';
            e += 'else result.a=1.0;\n';
        } else if (d.isEnabled(EffectType.member122)) {
            e += 'if (result.a<=0.0) {\n';
            e += '\tdiscard;\n';
            e += '\treturn;\n';
            e += '}\n';
        }
        if (d.isEnabled(EffectType.member96)) {
            e += 'gl_FragColor=_lc*0.5+0.5;\n';
        } else if (d.isEnabled(EffectType.member117)) {
            e += 'result.xyz=vec3(1.0,1.0,1.0);\n';
            e += 'gl_FragColor=result;\n';
        } else if (d.isEnabled(EffectType.member110)) {
            if (d.isEnabled(EffectType.member111)) {
                e += 'result=vec4(0.0,0.0,0.0,1.0);\n';
            } else {
                e += 'result=UnpackFloatToRGBA(gl_FragCoord.z);\n';
            }
            e += 'gl_FragColor=result;\n';
        } else {
            if (d.isEnabled(EffectType.member89)) {
                e += 'result=vec4(result.rgb*_ln*shadowFactor+step(1.0,shadowFactor)*_ls,result.a);\n';
            } else if (d.isEnabled(EffectType.member88)) {
                e += 'result=vec4(result.rgb*_ln,result.a);\n';
            }
            if (d.isEnabled(EffectType.LIGHT_SCATTERING)) {
                e += 'result.xyz=ApplyInOutScattering(result.xyz, vOutScattering, vInScattering);\n';
            }
            if (d.isEnabled(EffectType.DISTANCE_FOG)) {
                e += 'result=FogBasedOnDistance(result,uFogColour,uFogNear,uFogFar);\n';
            }
            if (d.isEnabled(EffectType.member101)) {
                e += 'float _lv=_ek-vVertexPosition.y;\n';
                e += 'float _lx=0.0;\n';
                e += 'if (_lv>0.0) {\n';
                e += '\t_lx=_lv/(_ek-_em);\n';
                e += '\t_lx=clamp(_lx,0.0,1.0);\n';
                e += '\tresult=result*(1.0-_lx)+vec4(_ei,1.0)*_lx;\n';
                e += '}\n';
            }
            e += 'gl_FragColor=result;\n';
        }
        e += '}\n';
        return e;
    }

    static getShaderConstants(d: EffectList): ShaderInput[] {
        const e = new Array<ShaderInput>(0);
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            d.isEnabled(EffectType.member89)
        ) {
            e.push(ShaderElement.member149);
            e.push(ShaderElement.member150);
            e.push(ShaderElement.member151);
            e.push(ShaderElement.member152);
            if (d.isEnabled(EffectType.POINT_LIGHTING)) {
                e.push(ShaderElement.uPointLightPositions);
                e.push(ShaderElement.uPointLightColours);
                e.push(ShaderElement.uPointLightCount);
            }
        }
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            (d.isEnabled(EffectType.SPECULAR_LIGHTING) || d.isEnabled(EffectType.ENVIRONMENT_CUBE))
        ) {
            e.push(ShaderElement.member227);
        }
        if (d.isEnabled(EffectType.TEXTURE_ATLAS)) {
            e.push(ShaderElement.uTextureAtlasPrimary);
            e.push(ShaderElement.uAtlasMetaPrimary);
            if (d.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                e.push(ShaderElement.uTextureAtlasSecondary);
                e.push(ShaderElement.uAtlasMetaSecondary);
            }
        }
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            d.isEnabled(EffectType.SHADOW_MAP)
        ) {
            e.push(ShaderElement.member166);
            e.push(ShaderElement.member164);
            e.push(ShaderElement.member167);
        }
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            d.isEnabled(EffectType.DISTANCE_FOG)
        ) {
            e.push(ShaderElement.uFogColour);
            e.push(ShaderElement.uFogFar);
            e.push(ShaderElement.uFogNear);
        }
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            d.isEnabled(EffectType.member101)
        ) {
            e.push(ShaderElement.member210);
            e.push(ShaderElement.member211);
            e.push(ShaderElement.member212);
        }
        if (
            !d.isEnabled(EffectType.member117) &&
            !d.isEnabled(EffectType.member110) &&
            !d.isEnabled(EffectType.member96) &&
            d.isEnabled(EffectType.ENVIRONMENT_CUBE)
        ) {
            e.push(ShaderElement.member188);
        }
        if (d.isEnabled(EffectType.member102)) {
            e.push(ShaderElement.member217);
        }
        if (d.isEnabled(EffectType.ALPHA_ENABLED)) {
            e.push(ShaderElement.uAlphaTestThreshold);
        }
        return e;
    }
}
let c = '';

function a(maxPointlightCount: number) {
    c += 'vec3 _kw;\n';
    c += 'float _kx;\n';
    for (let pointLightIndex = 0; pointLightIndex < maxPointlightCount; ++pointLightIndex) {
        c += '_kw=uPointLightPositions[' + pointLightIndex + '].xyz-vVertexPosition.xyz;\n';
        c += '_kx=clamp(dot(_lk,normalize(_kw)),0.0,1.0);\n';
        c += '_kx*=1.0-clamp(length(_kw)*uPointLightPositions[' + pointLightIndex + '].w,0.0,1.0);\n';
        c += '_kx*=clamp(uPointLightCount-' + pointLightIndex + '.0, 0.0, 1.0);\n';
        c += '_ln=_ln+ColourUnpack(float(uPointLightColours[' + pointLightIndex + ']))*_kx;\n';
    }
}
