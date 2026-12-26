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

// 789 obf: f.eua.a
// 789 obf: f.eua
export class WaterFS {
    private constructor() {}

    // 789 obf: f.eua._oi
    static method_6309(): string {
        {
            return '';
        }
    }

    // 789 obf: f.eua._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _sy;\n';
        var1 += 'varying vec4 _jg;\n';
        var1 += 'varying vec3 _ta;\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'varying vec4 _li;\n';
        }
        var1 += 'varying vec4 _lc;\n';
        var1 += 'varying vec4 _tb;\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVaryings(arg0);
        }
        if (arg0.isEnabled(EffectType.field_8446)) {
            if (arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                var1 += 'uniform vec3 _n;\n';
                var1 += 'uniform float _q;\n';
                var1 += 'uniform float _gf;\n';
                var1 += 'uniform vec3 _gh;\n';
            }
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'uniform sampler2D _t;\n';
            var1 += 'uniform vec3 _u;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'uniform sampler2D _w;\n';
                var1 += 'uniform vec3 _x;\n';
            }
        }
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'uniform sampler2D _bi;\n';
            var1 += 'uniform float _bg;\n';
            var1 += 'uniform vec4 _bk;\n';
        }
        var1 += 'uniform vec4 _fh;\n';
        var1 += 'uniform vec4 _fj;\n';
        var1 += 'uniform vec4 _fl;\n';
        var1 += 'uniform vec4 _gd;\n';
        var1 += 'uniform float _fp;\n';
        var1 += 'uniform float _fs;\n';
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || arg0.isEnabled(EffectType.REFLECTION)) {
            var1 += 'uniform float _fw;\n';
            var1 += 'uniform float _gl;\n';
        } else {
            var1 += 'uniform float _fy;\n';
        }
        var1 += 'uniform float _ga;\n';
        var1 += 'uniform vec4 _fr;\n';
        var1 += 'uniform float _fg;\n';
        var1 += 'uniform float _gc;\n';
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            var1 += 'uniform sampler2D _du;\n';
            var1 += 'uniform vec2 _dv;\n';
        }
        if (arg0.isEnabled(EffectType.REFLECTION)) {
            var1 += 'uniform sampler2D _dw;\n';
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += 'uniform vec4 _ce;\n';
            var1 += 'uniform float _cf;\n';
            var1 += 'uniform float _ch;\n';
        }
        var1 += 'uniform vec3 _dy;\n';
        var1 += 'uniform float _dz;\n';
        var1 += 'uniform float _ea;\n';
        if (arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            var1 += 'uniform samplerCube _cr;\n';
        }
        var1 += 'const float _td=-0.1137254901960784;\n';
        var1 += 'const float _te=0.30;\n';
        var1 += 'const vec3 _tg=vec3(-0.5,0.0,-0.5);\n';
        var1 += 'const vec3 _ti=vec3(2.0,1.0,2.0);\n';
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
        var1 += 'float _tj(float _tl, float _tm, float _ke) {\n';
        var1 += '	_ke=clamp((_ke-_tl)/(_tm-_tl),0.0,1.0);\n';
        var1 += '	return _ke*_ke*_ke*(_ke*(_ke*6.0-15.0)+10.0);\n';
        var1 += '}';
        var1 += 'float _to(vec3 _tt, vec3 _tu, float _tp, float _tr) {\n';
        var1 += '	float _tv=1.0-clamp(dot(_tt,_tu),0.0,1.0);\n';
        var1 += '	float _tw=_tv*_tv;\n';
        var1 += '	_tw*=_tw;\n';
        var1 += '	_tw*=_tv;\n';
        var1 += '	return clamp(_tw*(1.0-clamp(_tp,0.0,1.0))+_tp-_tr,0.0,1.0);\n';
        var1 += '}';
        var1 += 'void main(void) {\n';
        var1 += 'vec3 _io=_sy.xyz-_lc.xyz;\n';
        var1 += 'float _mb=0.0;\n';
        var1 += '_mb=(_dz-_lc.w)/(_dz-_ea);\n';
        var1 += '_mb=clamp(_mb,0.0,1.0);\n';
        var1 += 'vec4 _px=vec4(mix(_jg.rgb,_dy,_mb),_jg.a);\n';
        if (arg0.isEnabled(EffectType.field_8467)) {
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'vec4 _tx=_oy(vec4(_tb.pq,_fh.y,_fh.x),_t,_w,0.0,_u,_x).rgba;\n';
                var1 += 'vec4 _ty=_oy(vec4(_tb.pq,_fj.y,_fj.x),_t,_w,0.0,_u,_x).rgba;\n';
            } else {
                var1 += 'vec4 _tx=_oy(vec4(_tb.pq,_fh.y,_fh.x),_t,_u).rgba;\n';
                var1 += 'vec4 _ty=_oy(vec4(_tb.pq,_fj.y,_fj.x),_t,_u).rgba;\n';
            }
            var1 += 'float _tz=_sy.w;\n';
            var1 += '_tx.a*=_tz;\n';
            var1 += '_ty.a*=_tz;\n';
            var1 += 'vec4 _ua=mix(_px,_tx,clamp(_fh.y,0.0,1.0));\n';
            var1 += 'vec4 _uc=mix(_px,_ty,clamp(_fj.y,0.0,1.0));\n';
        } else {
            var1 += 'vec4 _ua=_px;\n';
            var1 += 'vec4 _uc=_px;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'float _ue=_oy(vec4(_tb.st,_gd.y,_gd.x),_t,_w,0.0,_u,_x).r;\n';
            var1 += 'vec3 _ug=_om(vec4(_tb.pq,_fh.z,_fh.x),_t,_w,0.0,_u,_x,1.0).rgb;\n';
            var1 += 'vec3 _uh=_om(vec4(_tb.pq,_fj.z,_fj.x),_t,_w,0.0,_u,_x,1.0).rgb;\n';
        } else {
            var1 += 'float _ue=_oy(vec4(_tb.st,_gd.y,_gd.x),_t,_u).r;\n';
            var1 += 'vec3 _ug=_om(vec4(_tb.pq,_fh.z,_fh.x),_t,_u,1.0).rgb;\n';
            var1 += 'vec3 _uh=_om(vec4(_tb.pq,_fj.z,_fj.x),_t,_u,1.0).rgb;\n';
        }
        var1 += '_ug.rg+=_td;\n';
        var1 += '_ug.rgb=_ug.rgb*2.0-1.0;\n';
        var1 += '_ug.xyz=_ug.xzy;\n';
        var1 += '_uh.rg+=_td;\n';
        var1 += '_uh.rgb=_uh.rgb*2.0-1.0;\n';
        var1 += '_uh.xyz=_uh.xzy;\n';
        var1 += 'float _ui=mix(1.0,0.0,smoothstep(0.0,0.5,_gc));\n';
        var1 += 'float _uk=mix(0.0,1.0,smoothstep(0.5,1.0,_gc));\n';
        var1 += 'float _ul=mix(_ui,_uk,step(0.5,_gc));\n';
        var1 += 'float _um=mix(_ul,_ue*_ul,smoothstep(0.0,0.5,_gc));\n';
        var1 += 'float _un=mix((1.0-_ue)*_ul,_ul,smoothstep(0.5,1.0,_gc));\n';
        var1 += 'float _up=mix(_um,_un,step(0.5,_gc));\n';
        var1 += '_ug=mix(_ug,_uh,_up);\n';
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || arg0.isEnabled(EffectType.REFLECTION)) {
            var1 += 'vec3 _tt=normalize(mix(_ta,_ug,_fw));\n';
        } else {
            var1 += 'vec3 _tt=normalize(mix(_ta,_ug,_fy));\n';
        }
        var1 += '_ua=mix(_ua,_uc,_up);\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'float _kn=length(_io);\n';
            var1 += 'float _kb=_kl(vec4(_li.xy+_tt.xz*0.009,_li.zw),_bi,_bg,_bk,_kn);\n';
        } else {
            var1 += 'float _kb=1.0;\n';
        }
        var1 += '_io=normalize(_io);\n';
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || arg0.isEnabled(EffectType.REFLECTION)) {
            var1 += 'float _uq=min(_lc.w,64.0)/4.0;\n';
            if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
                var1 += 'vec4 _ur=texture2D(_du,(gl_FragCoord.xy+(_tt.xz*_uq+vec2(0.0,-6.0)))*_dv);\n';
                var1 += 'vec3 _us=reflect(vec3(-_io.x,-_io.y,_io.z),vec3(0.0,1.0,0.0));\n';
                var1 += '_ur=_ur*(_gl)+textureCube(_cr,_us)*(1.0-_gl);\n';
                var1 += '_ur=_ur*_fs+_ua*max(0.0,1.0-(_fs)); _ur.a=0.0;\n';
            } else {
                var1 += 'vec4 _ur=vec4(0.0,0.0,0.0,0.0);\n';
            }
            if (arg0.isEnabled(EffectType.REFLECTION)) {
                var1 += 'vec4 _ut=texture2D(_dw,(gl_FragCoord.xy+(_tt.xz*_uq+vec2(0.0,-6.0)))*_dv);\n';
            } else {
                var1 += 'vec4 _ut=vec4(0.0,0.0,0.0,0.0);\n';
            }
        } else if (arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            var1 += 'vec3 _us=reflect(vec3(-_io.x,-_io.y,_io.z),vec3(0.0,1.0,0.0));\n';
            var1 += 'vec4 _ur=textureCube(_cr,_us);\n';
            var1 += '_ur=_ur*_fs+_ua*max(0.0,1.0-(_fs)); _ur.a=0.0;\n';
            var1 += 'vec4 _ut=vec4(0.0,0.0,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _ur=vec4(0.0,0.0,0.0,0.0);\n';
            var1 += 'vec4 _ut=vec4(0.0,0.0,0.0,0.0);\n';
        }

        var1 += 'float _uu=max(0.0,sign(_fp))*min(1.0, 1.0-min(_lc.w/_fp,1.0));\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'vec4 _uw=(_fr/255.0)*_oy(vec4(_tb.pq*_fl.w,_fl.y,_fl.x),_t,_w,0.0,_u,_x)*_uu;\n';
        } else {
            var1 += 'vec4 _uw=(_fr/255.0)*_oy(vec4(_tb.pq*_fl.w,_fl.y,_fl.x),_t,_u)*_uu;\n';
        }
        var1 += 'float _uy=-clamp(_ga,0.0,1.0);\n';
        var1 += 'float _uz=1.0-_to(_tt,_io,_te,_uy);\n';
        var1 += '_uz=_tj(0.0,1.0,_uz);\n';
        if (arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var1 += 'vec3 _vb=normalize(_n);\n';
            var1 += 'vec3 _vd=normalize(_vb+_io);\n';
            var1 += 'float _ve=dot(_vd,_tt);\n';
            var1 += 'float _vg=clamp(_ve*0.5+0.5,0.0,1.0);\n';
            var1 += 'vec3 _vh=_uz*clamp(_vb.y,0.0,1.0)*(pow(_vg,_q)*(_gf*1.8+0.2))*_gh;\n';
            var1 += '_vh+=_vh*25.0*clamp(_gf-0.05,0.0,1.0)*_gh;\n';
            var1 += 'vec3 _vj=(1.0-_uu)*clamp(_ua.a,0.0,1.0)*_vh.rgb;\n';
        } else {
            var1 += 'vec3 _vj=vec3(0.0,0.0,0.0);\n';
        }
        var1 += 'float _vl=950.0;\n';
        var1 += 'float _vn=min(1.0,1.0-min(_lc.w/_vl,1.0));\n';
        var1 += '_vn=pow(clamp(_vn*_vn*_vn*(_vn*(_vn*6.0-15.0)+10.0),0.0,1.0),15.0);';
        var1 += 'vec3 _vo=mix(_ur.rgb,_ua.rgb*0.5,_uz);\n';
        var1 += 'vec3 _vp=mix(_ur.rgb,_ut.rgb,_uz);\n';
        var1 += 'vec4 _ik=vec4(mix(_vo,_vp,_vn)*_ua.rgb*_kb,_ua.a);\n';
        if (arg0.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg0.isDisabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            var1 += '_ik.a*=(1.0-_vn*0.5);\n';
        }
        var1 += '_ik=clamp(_ik,0.0,1.0);\n';
        var1 += '_ik+=clamp(vec4(_uw.rgb,_uw.a),0.0,1.0);\n';
        var1 += '_ik+=step(1.0,_kb)*vec4(_vj,0.0);\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += '_ik.xyz=_bbf(_ik.xyz, _zt, _zv);\n';
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += '_ik=_ws(_ik,_ce,_ch,_cf);\n';
        }
        var1 += 'gl_FragColor=_ik;\n';
        var1 += '}';
        return var1;
    }

    // 789 obf: f.eua._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_8446)) {
            if (arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                var1.push(ShaderElement.field_8345);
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
            var1.push(ShaderElement._internal_dyn);
            var1.push(ShaderElement.field_8351);
            var1.push(ShaderElement.field_8352);
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1.push(ShaderElement.uFogColour);
            var1.push(ShaderElement.uFogFar);
            var1.push(ShaderElement.uFogNear);
        }
        var1.push(ShaderElement.field_8380);
        var1.push(ShaderElement.field_8381);
        var1.push(ShaderElement.field_8382);
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            var1.push(ShaderElement.uGlobalEnvironmentMap);
            var1.push(ShaderElement.field_8379);
        }
        if (arg0.isEnabled(EffectType.REFLECTION)) {
            var1.push(ShaderElement.uReflectionMap);
        }
        if (arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            var1.push(ShaderElement.field_8367);
        }
        var1.push(ShaderElement.field_8402);
        var1.push(ShaderElement.field_8403);
        var1.push(ShaderElement.field_8404);
        var1.push(ShaderElement.field_8416);
        var1.push(ShaderElement.field_8407);
        var1.push(ShaderElement.field_8408);
        var1.push(ShaderElement.field_8401);
        var1.push(ShaderElement.field_8415);
        var1.push(ShaderElement.field_8409);
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || arg0.isEnabled(EffectType.REFLECTION)) {
            var1.push(ShaderElement.field_8412);
            var1.push(ShaderElement.field_8419);
        } else {
            var1.push(ShaderElement.field_8413);
        }
        var1.push(ShaderElement.field_8414);
        return var1;
    }
}
