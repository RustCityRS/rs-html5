// 858 f.dlj, g.eua, bootstrap.bgo (module 36)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { LightScatteringEffectShader } from '../../effects/lightscattering/LightScatteringEffectShader';
import { UnpackRGBAUtils } from '../../../../../shaderlib/utils/UnpackRGBAUtils';
import { UnpackUtils } from '../../../../../shaderlib/utils/UnpackUtils';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';
import { ShadowMapFiltering } from '../../shared/ShadowMapFiltering';
import { DistanceFog } from '../../shared/DistanceFog';
import { ShaderElement } from '../../ShaderElement';

export class WaterFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = '';
        c += 'precision mediump float;\n';
        c += 'varying vec4 vPosition;\n';
        c += 'varying vec4 vVertexAlbedo;\n';
        c += 'varying vec3 _wx;\n';
        if (b.isEnabled(EffectType.SHADOW_MAP)) {
            c += 'varying vec4 _le;\n';
        }
        c += 'varying vec4 vVertexPosition;\n';
        c += 'varying vec4 _wz;\n';
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c += LightScatteringEffectShader.buildVaryings(b);
        }
        if (b.isEnabled(EffectType.member89)) {
            if (b.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                c += 'uniform vec3 _o;\n';
                c += 'uniform float uSpecularIntensity;\n';
                c += 'uniform float uSpecularShininess;\n';
                c += 'uniform vec3 uSunColour;\n';
            }
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += 'uniform sampler2D uTextureAtlasPrimary;\n';
            c += 'uniform vec3 uAtlasMetaPrimary;\n';
            if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                c += 'uniform sampler2D uTextureAtlasSecondary;\n';
                c += 'uniform vec3 uAtlasMetaSecondary;\n';
            }
        }
        if (b.isEnabled(EffectType.SHADOW_MAP)) {
            c += 'uniform sampler2D _bp;\n';
            c += 'uniform float _bm;\n';
            c += 'uniform vec4 _bq;\n';
        }
        c += 'uniform vec4 _fv;\n';
        c += 'uniform vec4 _fw;\n';
        c += 'uniform vec4 _fx;\n';
        c += 'uniform vec4 _gs;\n';
        c += 'uniform float _gc;\n';
        c += 'uniform float _gf;\n';
        if (b.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || b.isEnabled(EffectType.REFLECTION)) {
            c += 'uniform float _gk;\n';
            c += 'uniform float _gz;\n';
        } else {
            c += 'uniform float _gm;\n';
        }
        c += 'uniform float _go;\n';
        c += 'uniform vec4 _gd;\n';
        c += 'uniform float _ft;\n';
        c += 'uniform float _gq;\n';
        if (b.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            c += 'uniform sampler2D uGlobalEnvironmentMap;\n';
            c += 'uniform vec2 _ef;\n';
        }
        if (b.isEnabled(EffectType.REFLECTION)) {
            c += 'uniform sampler2D uReflectionMap;\n';
        }
        if (b.isEnabled(EffectType.DISTANCE_FOG)) {
            c += 'uniform vec4 uFogColour;\n';
            c += 'uniform float uFogFar;\n';
            c += 'uniform float uFogNear;\n';
        }
        c += 'uniform vec3 _ei;\n';
        c += 'uniform float _ek;\n';
        c += 'uniform float _em;\n';
        if (b.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            c += 'uniform samplerCube _da;\n';
        }
        c += 'const float gammaCorrection=-0.1137254901960784;\n';
        c += 'const float _xc=0.30;\n';
        c += 'const vec3 _xd=vec3(-0.5,0.0,-0.5);\n';
        c += 'const vec3 _xe=vec3(2.0,1.0,2.0);\n';
        ('\n');
        c += UnpackRGBAUtils.getSource(b);
        c += UnpackUtils.getSource(b);
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += TextureAtlasLookup.getSource(b, TextureAtlasLookupMode.REPEAT);
        }
        if (b.isEnabled(EffectType.SHADOW_MAP)) {
            c += ShadowMapFiltering.getSource(b);
        }
        if (b.isEnabled(EffectType.DISTANCE_FOG)) {
            c += DistanceFog.getSource(b);
        }
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c += LightScatteringEffectShader.buildFSFunctions(b);
        }
        c += 'float fade(float edge0, float edge1, float _ki) {\n';
        c += '\t_ki=clamp((_ki-edge0)/(edge1-edge0),0.0,1.0);\n';
        c += '\treturn _ki*_ki*_ki*(_ki*(_ki*6.0-15.0)+10.0);\n';
        c += '}';
        c += 'float _xj(vec3 _xo, vec3 _xp, float _xl, float _xm) {\n';
        c += '\tfloat _xr=1.0-clamp(dot(_xo,_xp),0.0,1.0);\n';
        c += '\tfloat _xs=_xr*_xr;\n';
        c += '\t_xs*=_xs;\n';
        c += '\t_xs*=_xr;\n';
        c += '\treturn clamp(_xs*(1.0-clamp(_xl,0.0,1.0))+_xl-_xm,0.0,1.0);\n';
        c += '}';
        c += 'void main(void) {\n';
        c += 'vec3 fragDirection=vPosition.xyz-vVertexPosition.xyz;\n';
        c += 'float _lx=0.0;\n';
        c += '_lx=(_ek-vVertexPosition.w)/(_ek-_em);\n';
        c += '_lx=clamp(_lx,0.0,1.0);\n';
        c += 'vec4 colour=vec4(mix(vVertexAlbedo.rgb,_ei,_lx),vVertexAlbedo.a);\n';
        if (b.isEnabled(EffectType.member124)) {
            if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                c +=
                    'vec4 _xu=getTexel(vec4(_wz.pq,_fv.y,_fv.x),uTextureAtlasPrimary,uTextureAtlasSecondary,0.0,uAtlasMetaPrimary,uAtlasMetaSecondary).rgba;\n';
                c +=
                    'vec4 _xw=getTexel(vec4(_wz.pq,_fw.y,_fw.x),uTextureAtlasPrimary,uTextureAtlasSecondary,0.0,uAtlasMetaPrimary,uAtlasMetaSecondary).rgba;\n';
            } else {
                c += 'vec4 _xu=getTexel(vec4(_wz.pq,_fv.y,_fv.x),uTextureAtlasPrimary,uAtlasMetaPrimary).rgba;\n';
                c += 'vec4 _xw=getTexel(vec4(_wz.pq,_fw.y,_fw.x),uTextureAtlasPrimary,uAtlasMetaPrimary).rgba;\n';
            }
            c += 'float _xy=vPosition.w;\n';
            c += '_xu.a*=_xy;\n';
            c += '_xw.a*=_xy;\n';
            c += 'vec4 _xz=mix(colour,_xu,clamp(_fv.y,0.0,1.0));\n';
            c += 'vec4 _ya=mix(colour,_xw,clamp(_fw.y,0.0,1.0));\n';
        } else {
            c += 'vec4 _xz=colour;\n';
            c += 'vec4 _ya=colour;\n';
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            c +=
                'float _yb=getTexel(vec4(_wz.st,_gs.y,_gs.x),uTextureAtlasPrimary,uTextureAtlasSecondary,0.0,uAtlasMetaPrimary,uAtlasMetaSecondary).r;\n';
            c +=
                'vec3 _yd=getTexelBias(vec4(_wz.pq,_fv.z,_fv.x),uTextureAtlasPrimary,uTextureAtlasSecondary,0.0,uAtlasMetaPrimary,uAtlasMetaSecondary,1.0).rgb;\n';
            c +=
                'vec3 _yf=getTexelBias(vec4(_wz.pq,_fw.z,_fw.x),uTextureAtlasPrimary,uTextureAtlasSecondary,0.0,uAtlasMetaPrimary,uAtlasMetaSecondary,1.0).rgb;\n';
        } else {
            c += 'float _yb=getTexel(vec4(_wz.st,_gs.y,_gs.x),uTextureAtlasPrimary,uAtlasMetaPrimary).r;\n';
            c += 'vec3 _yd=getTexelBias(vec4(_wz.pq,_fv.z,_fv.x),uTextureAtlasPrimary,uAtlasMetaPrimary,1.0).rgb;\n';
            c += 'vec3 _yf=getTexelBias(vec4(_wz.pq,_fw.z,_fw.x),uTextureAtlasPrimary,uAtlasMetaPrimary,1.0).rgb;\n';
        }
        c += '_yd.rg+=gammaCorrection;\n';
        c += '_yd.rgb=_yd.rgb*2.0-1.0;\n';
        c += '_yd.xyz=_yd.xzy;\n';
        c += '_yf.rg+=gammaCorrection;\n';
        c += '_yf.rgb=_yf.rgb*2.0-1.0;\n';
        c += '_yf.xyz=_yf.xzy;\n';
        c += 'float _yh=mix(1.0,0.0,smoothstep(0.0,0.5,_gq));\n';
        c += 'float _yi=mix(0.0,1.0,smoothstep(0.5,1.0,_gq));\n';
        c += 'float _yj=mix(_yh,_yi,step(0.5,_gq));\n';
        c += 'float _yk=mix(_yj,_yb*_yj,smoothstep(0.0,0.5,_gq));\n';
        c += 'float _ym=mix((1.0-_yb)*_yj,_yj,smoothstep(0.5,1.0,_gq));\n';
        c += 'float _yn=mix(_yk,_ym,step(0.5,_gq));\n';
        c += '_yd=mix(_yd,_yf,_yn);\n';
        if (b.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || b.isEnabled(EffectType.REFLECTION)) {
            c += 'vec3 _xo=normalize(mix(_wx,_yd,_gk));\n';
        } else {
            c += 'vec3 _xo=normalize(mix(_wx,_yd,_gm));\n';
        }
        c += '_xz=mix(_xz,_ya,_yn);\n';
        if (b.isEnabled(EffectType.SHADOW_MAP)) {
            c += 'float _kq=length(fragDirection);\n';
            c += 'float shadowFactor=_kp(vec4(_le.xy+_xo.xz*0.009,_le.zw),_bp,_bm,_bq,_kq);\n';
        } else {
            c += 'float shadowFactor=1.0;\n';
        }
        c += 'fragDirection=normalize(fragDirection);\n';
        if (b.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || b.isEnabled(EffectType.REFLECTION)) {
            c += 'float _yo=min(vVertexPosition.w,64.0)/4.0;\n';
            if (b.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
                c += 'vec4 _yq=texture2D(uGlobalEnvironmentMap,(gl_FragCoord.xy+(_xo.xz*_yo+vec2(0.0,-6.0)))*_ef);\n';
                c += 'vec3 _ys=reflect(vec3(-fragDirection.x,-fragDirection.y,fragDirection.z),vec3(0.0,1.0,0.0));\n';
                c += '_yq=_yq*(_gz)+textureCube(_da,_ys)*(1.0-_gz);\n';
                c += '_yq=_yq*_gf+_xz*max(0.0,1.0-(_gf)); _yq.a=0.0;\n';
            } else {
                c += 'vec4 _yq=vec4(0.0,0.0,0.0,0.0);\n';
            }
            if (b.isEnabled(EffectType.REFLECTION)) {
                c += 'vec4 _yt=texture2D(uReflectionMap,(gl_FragCoord.xy+(_xo.xz*_yo+vec2(0.0,-6.0)))*_ef);\n';
            } else {
                c += 'vec4 _yt=vec4(0.0,0.0,0.0,0.0);\n';
            }
        } else if (b.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            c += 'vec3 _ys=reflect(vec3(-fragDirection.x,-fragDirection.y,fragDirection.z),vec3(0.0,1.0,0.0));\n';
            c += 'vec4 _yq=textureCube(_da,_ys);\n';
            c += '_yq=_yq*_gf+_xz*max(0.0,1.0-(_gf)); _yq.a=0.0;\n';
            c += 'vec4 _yt=vec4(0.0,0.0,0.0,1.0);\n';
        } else {
            c += 'vec4 _yq=vec4(0.0,0.0,0.0,0.0);\n';
            c += 'vec4 _yt=vec4(0.0,0.0,0.0,0.0);\n';
        }
        c += 'float _yv=max(0.0,sign(_gc))*min(1.0, 1.0-min(vVertexPosition.w/_gc,1.0));\n';
        if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            c +=
                'vec4 _yx=(_gd/255.0)*getTexel(vec4(_wz.pq*_fx.w,_fx.y,_fx.x),uTextureAtlasPrimary,uTextureAtlasSecondary,0.0,uAtlasMetaPrimary,uAtlasMetaSecondary)*_yv;\n';
        } else {
            c += 'vec4 _yx=(_gd/255.0)*getTexel(vec4(_wz.pq*_fx.w,_fx.y,_fx.x),uTextureAtlasPrimary,uAtlasMetaPrimary)*_yv;\n';
        }
        c += 'float _yy=-clamp(_go,0.0,1.0);\n';
        c += 'float _yz=1.0-_xj(_xo,fragDirection,_xc,_yy);\n';
        c += '_yz=fade(0.0,1.0,_yz);\n';
        if (b.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            c += 'vec3 _za=normalize(_o);\n';
            c += 'vec3 _zc=normalize(_za+fragDirection);\n';
            c += 'float _zd=dot(_zc,_xo);\n';
            c += 'float _zf=clamp(_zd*0.5+0.5,0.0,1.0);\n';
            c += 'vec3 specularTerm=_yz*clamp(_za.y,0.0,1.0)*(pow(_zf,uSpecularIntensity)*(uSpecularShininess*1.8+0.2))*uSunColour;\n';
            c += 'specularTerm+=specularTerm*25.0*clamp(uSpecularShininess-0.05,0.0,1.0)*uSunColour;\n';
            c += 'vec3 _zh=(1.0-_yv)*clamp(_xz.a,0.0,1.0)*specularTerm.rgb;\n';
        } else {
            c += 'vec3 _zh=vec3(0.0,0.0,0.0);\n';
        }
        c += 'float _zi=950.0;\n';
        c += 'float _zk=min(1.0,1.0-min(vVertexPosition.w/_zi,1.0));\n';
        c += '_zk=pow(clamp(_zk*_zk*_zk*(_zk*(_zk*6.0-15.0)+10.0),0.0,1.0),15.0);';
        c += 'vec3 _zl=mix(_yq.rgb,_xz.rgb*0.5,_yz);\n';
        c += 'vec3 _zn=mix(_yq.rgb,_yt.rgb,_yz);\n';
        c += 'vec4 result=vec4(mix(_zl,_zn,_zk)*_xz.rgb*shadowFactor,_xz.a);\n';
        if (b.isEnabled(EffectType.ENVIRONMENT_CUBE) && b.isDisabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            c += 'result.a*=(1.0-_zk*0.5);\n';
        }
        c += 'result=clamp(result,0.0,1.0);\n';
        c += 'result+=clamp(vec4(_yx.rgb,_yx.a),0.0,1.0);\n';
        c += 'result+=step(1.0,shadowFactor)*vec4(_zh,0.0);\n';
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c += 'result.xyz=ApplyInOutScattering(result.xyz, vOutScattering, vInScattering);\n';
        }
        if (b.isEnabled(EffectType.DISTANCE_FOG)) {
            c += 'result=FogBasedOnDistance(result,uFogColour,uFogNear,uFogFar);\n';
        }
        c += 'gl_FragColor=result;\n';
        c += '}';
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        if (b.isEnabled(EffectType.member89)) {
            if (b.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                c.push(ShaderElement.member150);
                c.push(ShaderElement.uSpecularIntensity);
                c.push(ShaderElement.uSpecularShininess);
                c.push(ShaderElement.uSunColour);
            }
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c.push(ShaderElement.uTextureAtlasPrimary);
            c.push(ShaderElement.uAtlasMetaPrimary);
            if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                c.push(ShaderElement.uTextureAtlasSecondary);
                c.push(ShaderElement.uAtlasMetaSecondary);
            }
        }
        if (b.isEnabled(EffectType.SHADOW_MAP)) {
            c.push(ShaderElement.member166);
            c.push(ShaderElement.member164);
            c.push(ShaderElement.member167);
        }
        if (b.isEnabled(EffectType.DISTANCE_FOG)) {
            c.push(ShaderElement.uFogColour);
            c.push(ShaderElement.uFogFar);
            c.push(ShaderElement.uFogNear);
        }
        c.push(ShaderElement.member210);
        c.push(ShaderElement.member211);
        c.push(ShaderElement.member212);
        if (b.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            c.push(ShaderElement.uGlobalEnvironmentMap);
            c.push(ShaderElement.member208);
        }
        if (b.isEnabled(EffectType.REFLECTION)) {
            c.push(ShaderElement.uReflectionMap);
        }
        if (b.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            c.push(ShaderElement.member188);
        }
        c.push(ShaderElement.member235);
        c.push(ShaderElement.member236);
        c.push(ShaderElement.member237);
        c.push(ShaderElement.member249);
        c.push(ShaderElement.member240);
        c.push(ShaderElement.member241);
        c.push(ShaderElement.member234);
        c.push(ShaderElement.member248);
        c.push(ShaderElement.member242);
        if (b.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || b.isEnabled(EffectType.REFLECTION)) {
            c.push(ShaderElement.member245);
            c.push(ShaderElement.member254);
        } else {
            c.push(ShaderElement.member246);
        }
        c.push(ShaderElement.member247);
        return c;
    }
}
