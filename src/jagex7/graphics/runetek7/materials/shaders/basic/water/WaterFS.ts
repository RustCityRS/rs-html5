import type { EffectList } from '../../../../effects/EffectList';
import { UnpackRGBAUtils } from '../../../../../shaderlib/utils/UnpackRGBAUtils';
import { UnpackUtils } from '../../../../../shaderlib/utils/UnpackUtils';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { LightScatteringEffectShader } from '../../effects/lightscattering/LightScatteringEffectShader';
import { DistanceFog } from '../../shared/DistanceFog';
import { ShadowMapFiltering } from '../../shared/ShadowMapFiltering';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 858 obf: bootstrap.bgo.a
// 858 obf: bootstrap.bgo
export class WaterFS {
    private constructor() {}

    // 858 obf: bootstrap.bgo._mz
    static method_86(): string {
        {
            return '';
        }
    }

    // 858 obf: bootstrap.bgo._nc
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _wv;\n';
        var1 += 'varying vec4 _la;\n';
        var1 += 'varying vec3 _wx;\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'varying vec4 _le;\n';
        }
        var1 += 'varying vec4 _kz;\n';
        var1 += 'varying vec4 _wz;\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVaryings(arg0);
        }
        if (arg0.isEnabled(EffectType.field_207)) {
            if (arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                var1 += 'uniform vec3 _o;\n';
                var1 += 'uniform float _s;\n';
                var1 += 'uniform float _gw;\n';
                var1 += 'uniform vec3 _gx;\n';
            }
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _y;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'uniform sampler2D _z;\n';
                var1 += 'uniform vec3 _ba;\n';
            }
        }
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'uniform sampler2D _bp;\n';
            var1 += 'uniform float _bm;\n';
            var1 += 'uniform vec4 _bq;\n';
        }
        var1 += 'uniform vec4 _fv;\n';
        var1 += 'uniform vec4 _fw;\n';
        var1 += 'uniform vec4 _fx;\n';
        var1 += 'uniform vec4 _gs;\n';
        var1 += 'uniform float _gc;\n';
        var1 += 'uniform float _gf;\n';
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || arg0.isEnabled(EffectType.REFLECTION)) {
            var1 += 'uniform float _gk;\n';
            var1 += 'uniform float _gz;\n';
        } else {
            var1 += 'uniform float _gm;\n';
        }
        var1 += 'uniform float _go;\n';
        var1 += 'uniform vec4 _gd;\n';
        var1 += 'uniform float _ft;\n';
        var1 += 'uniform float _gq;\n';
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            var1 += 'uniform sampler2D _ed;\n';
            var1 += 'uniform vec2 _ef;\n';
        }
        if (arg0.isEnabled(EffectType.REFLECTION)) {
            var1 += 'uniform sampler2D _eg;\n';
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += 'uniform vec4 _cj;\n';
            var1 += 'uniform float _cl;\n';
            var1 += 'uniform float _cn;\n';
        }
        var1 += 'uniform vec3 _ei;\n';
        var1 += 'uniform float _ek;\n';
        var1 += 'uniform float _em;\n';
        if (arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            var1 += 'uniform samplerCube _da;\n';
        }
        var1 += 'const float _xb=-0.1137254901960784;\n';
        var1 += 'const float _xc=0.30;\n';
        var1 += 'const vec3 _xd=vec3(-0.5,0.0,-0.5);\n';
        var1 += 'const vec3 _xe=vec3(2.0,1.0,2.0);\n';
        ('\n');
        var1 += UnpackRGBAUtils.getSource(arg0);
        var1 += UnpackUtils.getSource(arg0);
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.REPEAT);
        }
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += ShadowMapFiltering.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += DistanceFog.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildFSFunctions(arg0);
        }
        var1 += 'float _xf(float _xg, float _xh, float _ki) {\n';
        var1 += '	_ki=clamp((_ki-_xg)/(_xh-_xg),0.0,1.0);\n';
        var1 += '	return _ki*_ki*_ki*(_ki*(_ki*6.0-15.0)+10.0);\n';
        var1 += '}';
        var1 += 'float _xj(vec3 _xo, vec3 _xp, float _xl, float _xm) {\n';
        var1 += '	float _xr=1.0-clamp(dot(_xo,_xp),0.0,1.0);\n';
        var1 += '	float _xs=_xr*_xr;\n';
        var1 += '	_xs*=_xs;\n';
        var1 += '	_xs*=_xr;\n';
        var1 += '	return clamp(_xs*(1.0-clamp(_xl,0.0,1.0))+_xl-_xm,0.0,1.0);\n';
        var1 += '}';
        var1 += 'void main(void) {\n';
        var1 += 'vec3 _iz=_wv.xyz-_kz.xyz;\n';
        var1 += 'float _lx=0.0;\n';
        var1 += '_lx=(_ek-_kz.w)/(_ek-_em);\n';
        var1 += '_lx=clamp(_lx,0.0,1.0);\n';
        var1 += 'vec4 _mg=vec4(mix(_la.rgb,_ei,_lx),_la.a);\n';
        if (arg0.isEnabled(EffectType.field_228)) {
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'vec4 _xu=_wc(vec4(_wz.pq,_fv.y,_fv.x),_w,_z,0.0,_y,_ba).rgba;\n';
                var1 += 'vec4 _xw=_wc(vec4(_wz.pq,_fw.y,_fw.x),_w,_z,0.0,_y,_ba).rgba;\n';
            } else {
                var1 += 'vec4 _xu=_wc(vec4(_wz.pq,_fv.y,_fv.x),_w,_y).rgba;\n';
                var1 += 'vec4 _xw=_wc(vec4(_wz.pq,_fw.y,_fw.x),_w,_y).rgba;\n';
            }
            var1 += 'float _xy=_wv.w;\n';
            var1 += '_xu.a*=_xy;\n';
            var1 += '_xw.a*=_xy;\n';
            var1 += 'vec4 _xz=mix(_mg,_xu,clamp(_fv.y,0.0,1.0));\n';
            var1 += 'vec4 _ya=mix(_mg,_xw,clamp(_fw.y,0.0,1.0));\n';
        } else {
            var1 += 'vec4 _xz=_mg;\n';
            var1 += 'vec4 _ya=_mg;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'float _yb=_wc(vec4(_wz.st,_gs.y,_gs.x),_w,_z,0.0,_y,_ba).r;\n';
            var1 += 'vec3 _yd=_vp(vec4(_wz.pq,_fv.z,_fv.x),_w,_z,0.0,_y,_ba,1.0).rgb;\n';
            var1 += 'vec3 _yf=_vp(vec4(_wz.pq,_fw.z,_fw.x),_w,_z,0.0,_y,_ba,1.0).rgb;\n';
        } else {
            var1 += 'float _yb=_wc(vec4(_wz.st,_gs.y,_gs.x),_w,_y).r;\n';
            var1 += 'vec3 _yd=_vp(vec4(_wz.pq,_fv.z,_fv.x),_w,_y,1.0).rgb;\n';
            var1 += 'vec3 _yf=_vp(vec4(_wz.pq,_fw.z,_fw.x),_w,_y,1.0).rgb;\n';
        }
        var1 += '_yd.rg+=_xb;\n';
        var1 += '_yd.rgb=_yd.rgb*2.0-1.0;\n';
        var1 += '_yd.xyz=_yd.xzy;\n';
        var1 += '_yf.rg+=_xb;\n';
        var1 += '_yf.rgb=_yf.rgb*2.0-1.0;\n';
        var1 += '_yf.xyz=_yf.xzy;\n';
        var1 += 'float _yh=mix(1.0,0.0,smoothstep(0.0,0.5,_gq));\n';
        var1 += 'float _yi=mix(0.0,1.0,smoothstep(0.5,1.0,_gq));\n';
        var1 += 'float _yj=mix(_yh,_yi,step(0.5,_gq));\n';
        var1 += 'float _yk=mix(_yj,_yb*_yj,smoothstep(0.0,0.5,_gq));\n';
        var1 += 'float _ym=mix((1.0-_yb)*_yj,_yj,smoothstep(0.5,1.0,_gq));\n';
        var1 += 'float _yn=mix(_yk,_ym,step(0.5,_gq));\n';
        var1 += '_yd=mix(_yd,_yf,_yn);\n';
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || arg0.isEnabled(EffectType.REFLECTION)) {
            var1 += 'vec3 _xo=normalize(mix(_wx,_yd,_gk));\n';
        } else {
            var1 += 'vec3 _xo=normalize(mix(_wx,_yd,_gm));\n';
        }
        var1 += '_xz=mix(_xz,_ya,_yn);\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'float _kq=length(_iz);\n';
            var1 += 'float _kg=_kp(vec4(_le.xy+_xo.xz*0.009,_le.zw),_bp,_bm,_bq,_kq);\n';
        } else {
            var1 += 'float _kg=1.0;\n';
        }
        var1 += '_iz=normalize(_iz);\n';
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || arg0.isEnabled(EffectType.REFLECTION)) {
            var1 += 'float _yo=min(_kz.w,64.0)/4.0;\n';
            if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
                var1 += 'vec4 _yq=texture2D(_ed,(gl_FragCoord.xy+(_xo.xz*_yo+vec2(0.0,-6.0)))*_ef);\n';
                var1 += 'vec3 _ys=reflect(vec3(-_iz.x,-_iz.y,_iz.z),vec3(0.0,1.0,0.0));\n';
                var1 += '_yq=_yq*(_gz)+textureCube(_da,_ys)*(1.0-_gz);\n';
                var1 += '_yq=_yq*_gf+_xz*max(0.0,1.0-(_gf)); _yq.a=0.0;\n';
            } else {
                var1 += 'vec4 _yq=vec4(0.0,0.0,0.0,0.0);\n';
            }
            if (arg0.isEnabled(EffectType.REFLECTION)) {
                var1 += 'vec4 _yt=texture2D(_eg,(gl_FragCoord.xy+(_xo.xz*_yo+vec2(0.0,-6.0)))*_ef);\n';
            } else {
                var1 += 'vec4 _yt=vec4(0.0,0.0,0.0,0.0);\n';
            }
        } else if (arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            var1 += 'vec3 _ys=reflect(vec3(-_iz.x,-_iz.y,_iz.z),vec3(0.0,1.0,0.0));\n';
            var1 += 'vec4 _yq=textureCube(_da,_ys);\n';
            var1 += '_yq=_yq*_gf+_xz*max(0.0,1.0-(_gf)); _yq.a=0.0;\n';
            var1 += 'vec4 _yt=vec4(0.0,0.0,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _yq=vec4(0.0,0.0,0.0,0.0);\n';
            var1 += 'vec4 _yt=vec4(0.0,0.0,0.0,0.0);\n';
        }

        var1 += 'float _yv=max(0.0,sign(_gc))*min(1.0, 1.0-min(_kz.w/_gc,1.0));\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'vec4 _yx=(_gd/255.0)*_wc(vec4(_wz.pq*_fx.w,_fx.y,_fx.x),_w,_z,0.0,_y,_ba)*_yv;\n';
        } else {
            var1 += 'vec4 _yx=(_gd/255.0)*_wc(vec4(_wz.pq*_fx.w,_fx.y,_fx.x),_w,_y)*_yv;\n';
        }
        var1 += 'float _yy=-clamp(_go,0.0,1.0);\n';
        var1 += 'float _yz=1.0-_xj(_xo,_iz,_xc,_yy);\n';
        var1 += '_yz=_xf(0.0,1.0,_yz);\n';
        if (arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var1 += 'vec3 _za=normalize(_o);\n';
            var1 += 'vec3 _zc=normalize(_za+_iz);\n';
            var1 += 'float _zd=dot(_zc,_xo);\n';
            var1 += 'float _zf=clamp(_zd*0.5+0.5,0.0,1.0);\n';
            var1 += 'vec3 _zg=_yz*clamp(_za.y,0.0,1.0)*(pow(_zf,_s)*(_gw*1.8+0.2))*_gx;\n';
            var1 += '_zg+=_zg*25.0*clamp(_gw-0.05,0.0,1.0)*_gx;\n';
            var1 += 'vec3 _zh=(1.0-_yv)*clamp(_xz.a,0.0,1.0)*_zg.rgb;\n';
        } else {
            var1 += 'vec3 _zh=vec3(0.0,0.0,0.0);\n';
        }
        var1 += 'float _zi=950.0;\n';
        var1 += 'float _zk=min(1.0,1.0-min(_kz.w/_zi,1.0));\n';
        var1 += '_zk=pow(clamp(_zk*_zk*_zk*(_zk*(_zk*6.0-15.0)+10.0),0.0,1.0),15.0);';
        var1 += 'vec3 _zl=mix(_yq.rgb,_xz.rgb*0.5,_yz);\n';
        var1 += 'vec3 _zn=mix(_yq.rgb,_yt.rgb,_yz);\n';
        var1 += 'vec4 _ix=vec4(mix(_zl,_zn,_zk)*_xz.rgb*_kg,_xz.a);\n';
        if (arg0.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg0.isDisabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            var1 += '_ix.a*=(1.0-_zk*0.5);\n';
        }
        var1 += '_ix=clamp(_ix,0.0,1.0);\n';
        var1 += '_ix+=clamp(vec4(_yx.rgb,_yx.a),0.0,1.0);\n';
        var1 += '_ix+=step(1.0,_kg)*vec4(_zh,0.0);\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += '_ix.xyz=_ss(_ix.xyz, _rk, _rl);\n';
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += '_ix=_zs(_ix,_cj,_cn,_cl);\n';
        }
        var1 += 'gl_FragColor=_ix;\n';
        var1 += '}';
        return var1;
    }

    // 858 obf: bootstrap.bgo._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_207)) {
            if (arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                var1.push(ShaderElement.field_105);
                var1.push(ShaderElement.uSpecularIntensity);
                var1.push(ShaderElement.uSpecularShininess);
                var1.push(ShaderElement.uSunColour);
            }
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.uTextureAtlasPrimary);
            var1.push(ShaderElement.uAtlasMetaPrimary);
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.push(ShaderElement.uTextureAtlasSecondary);
                var1.push(ShaderElement.uAtlasMetaSecondary);
            }
        }
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1.push(ShaderElement.field_112);
            var1.push(ShaderElement.field_111);
            var1.push(ShaderElement.field_113);
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1.push(ShaderElement.uFogColour);
            var1.push(ShaderElement.uFogFar);
            var1.push(ShaderElement.uFogNear);
        }
        var1.push(ShaderElement.field_141);
        var1.push(ShaderElement.field_142);
        var1.push(ShaderElement.field_143);
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            var1.push(ShaderElement.uGlobalEnvironmentMap);
            var1.push(ShaderElement.field_140);
        }
        if (arg0.isEnabled(EffectType.REFLECTION)) {
            var1.push(ShaderElement.uReflectionMap);
        }
        if (arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            var1.push(ShaderElement.field_128);
        }
        var1.push(ShaderElement.field_163);
        var1.push(ShaderElement.field_164);
        var1.push(ShaderElement.field_165);
        var1.push(ShaderElement.field_177);
        var1.push(ShaderElement.field_168);
        var1.push(ShaderElement.field_169);
        var1.push(ShaderElement.field_162);
        var1.push(ShaderElement.field_176);
        var1.push(ShaderElement.field_170);
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || arg0.isEnabled(EffectType.REFLECTION)) {
            var1.push(ShaderElement.field_173);
            var1.push(ShaderElement.field_180);
        } else {
            var1.push(ShaderElement.field_174);
        }
        var1.push(ShaderElement.field_175);
        return var1;
    }
}
