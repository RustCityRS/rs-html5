// 858 f.efw, g.eud, bootstrap.bgt (module 57)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { LightScatteringEffectShader } from '../../effects/lightscattering/LightScatteringEffectShader';
import { PointLightConstants } from '../../../../lighting/PointLightConstants';
import { UnpackRGBAUtils } from '../../../../../shaderlib/utils/UnpackRGBAUtils';
import { UnpackUtils } from '../../../../../shaderlib/utils/UnpackUtils';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';
import { ShadowMapFiltering } from '../../shared/ShadowMapFiltering';
import { DistanceFog } from '../../shared/DistanceFog';
import { ShaderElement } from '../../ShaderElement';

export class TerrainFS {
    static member283() {
        return '';
    }

    static getSource(d: EffectList) {
        let g = '';
        g += 'precision mediump float;\n';
        if (d.isEnabled(EffectType.member96)) {
            g += 'varying vec4 _lc;\n';
            if (d.isEnabled(EffectType.member102)) {
                g += 'uniform vec4 _eu;\n';
            }
            g += 'void main(void) {\n';
            if (d.isEnabled(EffectType.member102)) {
                g += 'float _li=_rt(gl_FragCoord.xy,_eu.xy);\n';
                g += 'if (_li<_eu.z && (1.0/gl_FragCoord.w)<_eu.w) {\n';
                g += '   discard;\n';
                g += '   return;\n';
            }
            g += 'gl_FragColor=_lc*0.5+0.5;\n';
            g += '}\n';
        } else {
            if (d.isEnabled(EffectType.member109)) {
                g += 'varying vec4 vVertexAlbedo;\n';
            }
            let e = false;
            if (d.isEnabled(EffectType.member89)) {
                e = true;
            }
            if (d.isEnabled(EffectType.TEXTURE_ATLAS)) {
                g += 'varying mat4 vTextureMeta;\n';
            }
            if (d.isEnabled(EffectType.member101)) {
                g += 'varying vec4 _pv;\n';
            }
            if (d.isEnabled(EffectType.LIGHT_SCATTERING)) {
                g += LightScatteringEffectShader.buildVaryings(d);
            }
            let h = false;
            if (d.isEnabled(EffectType.SHADOW_MAP)) {
                h = true;
            }
            if (e || h) {
                g += 'varying vec3 _lc;\n';
                g += 'varying vec4 _pw;\n';
            }
            if (d.isEnabled(EffectType.member89)) {
                g += 'uniform vec3 _m;\n';
                g += 'uniform vec3 _o;\n';
                g += 'uniform vec3 _p;\n';
                g += 'uniform vec3 _r;\n';
                if (d.isEnabled(EffectType.POINT_LIGHTING)) {
                    g += 'uniform vec4 uPointLightPositions[' + PointLightConstants.MAX_TERRAIN_POINTLIGHTS + '];\n';
                    g += 'uniform int uPointLightColours[' + PointLightConstants.MAX_TERRAIN_POINTLIGHTS + '];\n';
                    g += 'uniform float uPointLightCount;\n';
                }
            }
            if (d.isEnabled(EffectType.TEXTURE_ATLAS)) {
                g += 'uniform sampler2D uTextureAtlasPrimary;\n';
                g += 'uniform vec3 uAtlasMetaPrimary;\n';
                if (d.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    g += 'uniform sampler2D uTextureAtlasSecondary;\n';
                    g += 'uniform vec3 uAtlasMetaSecondary;\n';
                }
            }
            if (d.isEnabled(EffectType.SHADOW_MAP)) {
                g += 'uniform sampler2D _bp;\n';
                g += 'uniform float _bm;\n';
                g += 'uniform mat4 uSunlightViewMatrix;\n';
                g += 'uniform vec4 _bq;\n';
                g += 'const mat4 _ow=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
            }
            if (d.isEnabled(EffectType.DISTANCE_FOG)) {
                g += 'uniform vec4 uFogColour;\n';
                g += 'uniform float uFogFar;\n';
                g += 'uniform float uFogNear;\n';
            }
            if (d.isEnabled(EffectType.member102)) {
                g += 'uniform vec4 _eu;\n';
            }
            g += UnpackRGBAUtils.getSource(d);
            g += UnpackUtils.getSource(d);
            if (d.isEnabled(EffectType.TEXTURE_ATLAS)) {
                g += TextureAtlasLookup.getSource(d, TextureAtlasLookupMode.REPEAT);
            }
            if (d.isEnabled(EffectType.SHADOW_MAP)) {
                g += ShadowMapFiltering.getSource(d);
            }
            if (d.isEnabled(EffectType.DISTANCE_FOG)) {
                g += DistanceFog.getSource(d);
            }
            if (d.isEnabled(EffectType.LIGHT_SCATTERING)) {
                g += LightScatteringEffectShader.buildFSFunctions(d);
            }
            g += 'void main(void) {\n';
            if (d.isEnabled(EffectType.member102)) {
                g += 'float _li=_rt(gl_FragCoord.xy,_eu.xy);\n';
                g += 'if (_li<_eu.z && (1.0/gl_FragCoord.w)<_eu.w) {\n';
                g += '   discard;\n';
                g += '   return;\n';
                g += '}\n';
            }
            if (d.isEnabled(EffectType.TEXTURE_ATLAS)) {
                if (d.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    g += 'vec4 textureMeta=vTextureMeta[0];\n';
                    g += 'float _qb=step(32768.0,textureMeta.w);\n';
                    g += 'textureMeta.w=textureMeta.w-_qb*65536.0;\n';
                    g +=
                        'vec4 _qc=getTexel(textureMeta,uTextureAtlasPrimary,uTextureAtlasSecondary,_qb,uAtlasMetaPrimary,uAtlasMetaSecondary);\n';
                    g += 'vec4 _qe=vTextureMeta[1];\n';
                    g += 'float _qf=step(32768.0,_qe.w);\n';
                    g += '_qe.w=_qe.w-_qf*65536.0;\n';
                    g += 'vec4 _qg=getTexel(_qe,uTextureAtlasPrimary,uTextureAtlasSecondary,_qf,uAtlasMetaPrimary,uAtlasMetaSecondary);\n';
                    g += 'vec4 _qi=vTextureMeta[2];\n';
                    g += 'float _qj=step(32768.0,_qi.w);\n';
                    g += '_qi.w=_qi.w-_qj*65536.0;\n';
                    g += 'vec4 _ql=getTexel(_qi,uTextureAtlasPrimary,uTextureAtlasSecondary,_qj,uAtlasMetaPrimary,uAtlasMetaSecondary);\n';
                } else {
                    g += 'vec4 _qc=getTexel(vTextureMeta[0],uTextureAtlasPrimary,uAtlasMetaPrimary);\n';
                    g += 'vec4 _qg=getTexel(vTextureMeta[1],uTextureAtlasPrimary,uAtlasMetaPrimary);\n';
                    g += 'vec4 _ql=getTexel(vTextureMeta[2],uTextureAtlasPrimary,uAtlasMetaPrimary);\n';
                }
                g += 'vec4 _qn=vec4(_qc*vTextureMeta[3].x+_qg*vTextureMeta[3].y+_ql*vTextureMeta[3].z);\n';
                g += 'vec4 result=vec4(_qn.rgb*vVertexAlbedo.rgb,vVertexAlbedo.a);\n';
            } else if (d.isEnabled(EffectType.member109)) {
                g += 'vec4 result=vVertexAlbedo;\n';
            } else if (d.isEnabled(EffectType.member117)) {
                g += 'vec4 result=vec4(1.0,1.0,1.0,1.0);\n';
            } else if (d.isEnabled(EffectType.member110)) {
                if (d.isEnabled(EffectType.member111)) {
                    g += 'vec4 result=vec4(0.0,0.0,0.0,1.0);\n';
                } else {
                    g += 'vec4 result=UnpackFloatToRGBA(gl_FragCoord.z);\n';
                }
            }
            if (d.isEnabled(EffectType.member89)) {
                g += 'vec3 _lk=normalize(_lc);\n';
                g += 'float _lm=dot(_lk,_o);\n';
                g += 'vec3 _pm=_m+_p*clamp(_lm,0.0,1.0)+_r*clamp(_lm,-1.0,0.0);\n';
                if (d.isEnabled(EffectType.POINT_LIGHTING)) {
                    if (c.length === 0) {
                        a(PointLightConstants.MAX_TERRAIN_POINTLIGHTS);
                    }
                    g += c;
                }
            } else if (d.isEnabled(EffectType.member88)) {
                g += 'vec3 _pm=vec3(1.0,1.0,1.0);\n';
            }
            if (d.isEnabled(EffectType.SHADOW_MAP)) {
                g += 'float _qo = _kp(_ow*uSunlightViewMatrix*vec4(_pw.xyz,1.0),_bp,_bm,_bq,_pw.w);\n';
                g += '_pm*=_qo;\n';
            }
            if (d.isEnabled(EffectType.member96)) {
                g += '_pm*=texture2D(_wr,gl_FragCoord.xy*_ws).x;\n';
            }
            if (d.isEnabled(EffectType.member89) || d.isEnabled(EffectType.member88)) {
                g += 'result=vec4(result.rgb*_pm,result.a);\n';
            }
            if (d.isEnabled(EffectType.LIGHT_SCATTERING)) {
                g += 'result.xyz=ApplyInOutScattering(result.xyz, vOutScattering, vInScattering);\n';
            }
            if (d.isEnabled(EffectType.DISTANCE_FOG)) {
                g += 'result=FogBasedOnDistance(result,uFogColour,uFogNear,uFogFar);\n';
            }
            if (d.isEnabled(EffectType.member101)) {
                g += 'result=result*(1.0-_pv.w)+vec4(_pv.rgb,1.0)*_pv.w;\n';
            }
            g += 'gl_FragColor=result;\n';
            g += '}\n';
        }
        return g;
    }

    static getShaderConstants(d: EffectList): ShaderInput[] {
        const e = new Array<ShaderInput>(0);
        if (d.isEnabled(EffectType.member102)) {
            e.push(ShaderElement.member217);
        }
        if (d.isEnabled(EffectType.member96)) {
        } else {
            if (d.isEnabled(EffectType.member89)) {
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
            if (d.isEnabled(EffectType.TEXTURE_ATLAS)) {
                e.push(ShaderElement.uTextureAtlasPrimary);
                e.push(ShaderElement.uAtlasMetaPrimary);
                if (d.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    e.push(ShaderElement.uTextureAtlasSecondary);
                    e.push(ShaderElement.uAtlasMetaSecondary);
                }
            }
            if (d.isEnabled(EffectType.SHADOW_MAP)) {
                e.push(ShaderElement.member166);
                e.push(ShaderElement.member164);
                e.push(ShaderElement.uSunlightViewMatrix);
                e.push(ShaderElement.member167);
            }
            if (d.isEnabled(EffectType.DISTANCE_FOG)) {
                e.push(ShaderElement.uFogColour);
                e.push(ShaderElement.uFogFar);
                e.push(ShaderElement.uFogNear);
            }
        }
        return e;
    }
}
let c = '';

function a(e: number) {
    c += 'vec3 _kw;\n';
    c += 'float _kx;\n';
    for (let d = 0; d < e; ++d) {
        c += '_kw=uPointLightPositions[' + d + '].xyz-_pw.xyz;\n';
        c += '_kx=clamp(dot(_lk,normalize(_kw)),0.0,1.0);\n';
        c += '_kx*=1.0-clamp(length(_kw)*uPointLightPositions[' + d + '].w,0.0,1.0);\n';
        c += '_kx*=clamp(uPointLightCount-' + d + '.0, 0.0, 1.0);\n';
        c += '_pm=_pm+ColourUnpack(float(uPointLightColours[' + d + ']))*_kx;\n';
    }
}
