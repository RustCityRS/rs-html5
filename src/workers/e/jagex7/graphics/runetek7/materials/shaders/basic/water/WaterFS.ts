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

// 789 obf: e.dlj.a
// 789 obf: e.dlj
export class WaterFS {
    private constructor() {}

    // 789 obf: e.dlj._oi
    static method_5317(): string {
        {
            return '';
        }
    }

    // 789 obf: e.dlj._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _tq;\n';
        var1 += 'varying vec4 _jn;\n';
        var1 += 'varying vec3 _ts;\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'varying vec4 _lr;\n';
        }
        var1 += 'varying vec4 _lm;\n';
        var1 += 'varying vec4 _tu;\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVaryings(arg0);
        }
        if (arg0.isEnabled(EffectType.field_6987)) {
            if (arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                var1 += 'uniform vec3 _n;\n';
                var1 += 'uniform float _s;\n';
                var1 += 'uniform float _go;\n';
                var1 += 'uniform vec3 _gp;\n';
            }
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'uniform sampler2D _v;\n';
            var1 += 'uniform vec3 _w;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'uniform sampler2D _x;\n';
                var1 += 'uniform vec3 _z;\n';
            }
        }
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'uniform sampler2D _bm;\n';
            var1 += 'uniform float _bj;\n';
            var1 += 'uniform vec4 _bo;\n';
        }
        var1 += 'uniform vec4 _fo;\n';
        var1 += 'uniform vec4 _fq;\n';
        var1 += 'uniform vec4 _fs;\n';
        var1 += 'uniform vec4 _gl;\n';
        var1 += 'uniform float _fx;\n';
        var1 += 'uniform float _gb;\n';
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || arg0.isEnabled(EffectType.REFLECTION)) {
            var1 += 'uniform float _ge;\n';
            var1 += 'uniform float _gs;\n';
        } else {
            var1 += 'uniform float _gg;\n';
        }
        var1 += 'uniform float _gi;\n';
        var1 += 'uniform vec4 _fz;\n';
        var1 += 'uniform float _fn;\n';
        var1 += 'uniform float _gj;\n';
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            var1 += 'uniform sampler2D _ea;\n';
            var1 += 'uniform vec2 _ec;\n';
        }
        if (arg0.isEnabled(EffectType.REFLECTION)) {
            var1 += 'uniform sampler2D _ee;\n';
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += 'uniform vec4 _ch;\n';
            var1 += 'uniform float _ci;\n';
            var1 += 'uniform float _ck;\n';
        }
        var1 += 'uniform vec3 _eg;\n';
        var1 += 'uniform float _ei;\n';
        var1 += 'uniform float _ek;\n';
        if (arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            var1 += 'uniform samplerCube _cu;\n';
        }
        var1 += 'const float _tv=-0.1137254901960784;\n';
        var1 += 'const float _tw=0.30;\n';
        var1 += 'const vec3 _ty=vec3(-0.5,0.0,-0.5);\n';
        var1 += 'const vec3 _ua=vec3(2.0,1.0,2.0);\n';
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
        var1 += 'float _ub(float _uc, float _ue, float _km) {\n';
        var1 += '	_km=clamp((_km-_uc)/(_ue-_uc),0.0,1.0);\n';
        var1 += '	return _km*_km*_km*(_km*(_km*6.0-15.0)+10.0);\n';
        var1 += '}';
        var1 += 'float _uf(vec3 _uk, vec3 _um, float _uh, float _ui) {\n';
        var1 += '	float _uo=1.0-clamp(dot(_uk,_um),0.0,1.0);\n';
        var1 += '	float _up=_uo*_uo;\n';
        var1 += '	_up*=_up;\n';
        var1 += '	_up*=_uo;\n';
        var1 += '	return clamp(_up*(1.0-clamp(_uh,0.0,1.0))+_uh-_ui,0.0,1.0);\n';
        var1 += '}';
        var1 += 'void main(void) {\n';
        var1 += 'vec3 _iv=_tq.xyz-_lm.xyz;\n';
        var1 += 'float _ml=0.0;\n';
        var1 += '_ml=(_ei-_lm.w)/(_ei-_ek);\n';
        var1 += '_ml=clamp(_ml,0.0,1.0);\n';
        var1 += 'vec4 _qj=vec4(mix(_jn.rgb,_eg,_ml),_jn.a);\n';
        if (arg0.isEnabled(EffectType.field_7008)) {
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'vec4 _ur=_pn(vec4(_tu.pq,_fo.y,_fo.x),_v,_x,0.0,_w,_z).rgba;\n';
                var1 += 'vec4 _us=_pn(vec4(_tu.pq,_fq.y,_fq.x),_v,_x,0.0,_w,_z).rgba;\n';
            } else {
                var1 += 'vec4 _ur=_pn(vec4(_tu.pq,_fo.y,_fo.x),_v,_w).rgba;\n';
                var1 += 'vec4 _us=_pn(vec4(_tu.pq,_fq.y,_fq.x),_v,_w).rgba;\n';
            }
            var1 += 'float _ut=_tq.w;\n';
            var1 += '_ur.a*=_ut;\n';
            var1 += '_us.a*=_ut;\n';
            var1 += 'vec4 _uu=mix(_qj,_ur,clamp(_fo.y,0.0,1.0));\n';
            var1 += 'vec4 _uv=mix(_qj,_us,clamp(_fq.y,0.0,1.0));\n';
        } else {
            var1 += 'vec4 _uu=_qj;\n';
            var1 += 'vec4 _uv=_qj;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'float _uw=_pn(vec4(_tu.st,_gl.y,_gl.x),_v,_x,0.0,_w,_z).r;\n';
            var1 += 'vec3 _ux=_ox(vec4(_tu.pq,_fo.z,_fo.x),_v,_x,0.0,_w,_z,1.0).rgb;\n';
            var1 += 'vec3 _uy=_ox(vec4(_tu.pq,_fq.z,_fq.x),_v,_x,0.0,_w,_z,1.0).rgb;\n';
        } else {
            var1 += 'float _uw=_pn(vec4(_tu.st,_gl.y,_gl.x),_v,_w).r;\n';
            var1 += 'vec3 _ux=_ox(vec4(_tu.pq,_fo.z,_fo.x),_v,_w,1.0).rgb;\n';
            var1 += 'vec3 _uy=_ox(vec4(_tu.pq,_fq.z,_fq.x),_v,_w,1.0).rgb;\n';
        }
        var1 += '_ux.rg+=_tv;\n';
        var1 += '_ux.rgb=_ux.rgb*2.0-1.0;\n';
        var1 += '_ux.xyz=_ux.xzy;\n';
        var1 += '_uy.rg+=_tv;\n';
        var1 += '_uy.rgb=_uy.rgb*2.0-1.0;\n';
        var1 += '_uy.xyz=_uy.xzy;\n';
        var1 += 'float _va=mix(1.0,0.0,smoothstep(0.0,0.5,_gj));\n';
        var1 += 'float _vb=mix(0.0,1.0,smoothstep(0.5,1.0,_gj));\n';
        var1 += 'float _vd=mix(_va,_vb,step(0.5,_gj));\n';
        var1 += 'float _ve=mix(_vd,_uw*_vd,smoothstep(0.0,0.5,_gj));\n';
        var1 += 'float _vg=mix((1.0-_uw)*_vd,_vd,smoothstep(0.5,1.0,_gj));\n';
        var1 += 'float _vh=mix(_ve,_vg,step(0.5,_gj));\n';
        var1 += '_ux=mix(_ux,_uy,_vh);\n';
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || arg0.isEnabled(EffectType.REFLECTION)) {
            var1 += 'vec3 _uk=normalize(mix(_ts,_ux,_ge));\n';
        } else {
            var1 += 'vec3 _uk=normalize(mix(_ts,_ux,_gg));\n';
        }
        var1 += '_uu=mix(_uu,_uv,_vh);\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'float _kv=length(_iv);\n';
            var1 += 'float _kj=_ku(vec4(_lr.xy+_uk.xz*0.009,_lr.zw),_bm,_bj,_bo,_kv);\n';
        } else {
            var1 += 'float _kj=1.0;\n';
        }
        var1 += '_iv=normalize(_iv);\n';
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || arg0.isEnabled(EffectType.REFLECTION)) {
            var1 += 'float _vj=min(_lm.w,64.0)/4.0;\n';
            if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
                var1 += 'vec4 _vl=texture2D(_ea,(gl_FragCoord.xy+(_uk.xz*_vj+vec2(0.0,-6.0)))*_ec);\n';
                var1 += 'vec3 _vn=reflect(vec3(-_iv.x,-_iv.y,_iv.z),vec3(0.0,1.0,0.0));\n';
                var1 += '_vl=_vl*(_gs)+textureCube(_cu,_vn)*(1.0-_gs);\n';
                var1 += '_vl=_vl*_gb+_uu*max(0.0,1.0-(_gb)); _vl.a=0.0;\n';
            } else {
                var1 += 'vec4 _vl=vec4(0.0,0.0,0.0,0.0);\n';
            }
            if (arg0.isEnabled(EffectType.REFLECTION)) {
                var1 += 'vec4 _vo=texture2D(_ee,(gl_FragCoord.xy+(_uk.xz*_vj+vec2(0.0,-6.0)))*_ec);\n';
            } else {
                var1 += 'vec4 _vo=vec4(0.0,0.0,0.0,0.0);\n';
            }
        } else if (arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            var1 += 'vec3 _vn=reflect(vec3(-_iv.x,-_iv.y,_iv.z),vec3(0.0,1.0,0.0));\n';
            var1 += 'vec4 _vl=textureCube(_cu,_vn);\n';
            var1 += '_vl=_vl*_gb+_uu*max(0.0,1.0-(_gb)); _vl.a=0.0;\n';
            var1 += 'vec4 _vo=vec4(0.0,0.0,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _vl=vec4(0.0,0.0,0.0,0.0);\n';
            var1 += 'vec4 _vo=vec4(0.0,0.0,0.0,0.0);\n';
        }

        var1 += 'float _vp=max(0.0,sign(_fx))*min(1.0, 1.0-min(_lm.w/_fx,1.0));\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'vec4 _vq=(_fz/255.0)*_pn(vec4(_tu.pq*_fs.w,_fs.y,_fs.x),_v,_x,0.0,_w,_z)*_vp;\n';
        } else {
            var1 += 'vec4 _vq=(_fz/255.0)*_pn(vec4(_tu.pq*_fs.w,_fs.y,_fs.x),_v,_w)*_vp;\n';
        }
        var1 += 'float _vr=-clamp(_gi,0.0,1.0);\n';
        var1 += 'float _vt=1.0-_uf(_uk,_iv,_tw,_vr);\n';
        var1 += '_vt=_ub(0.0,1.0,_vt);\n';
        if (arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var1 += 'vec3 _vu=normalize(_n);\n';
            var1 += 'vec3 _vw=normalize(_vu+_iv);\n';
            var1 += 'float _vx=dot(_vw,_uk);\n';
            var1 += 'float _vz=clamp(_vx*0.5+0.5,0.0,1.0);\n';
            var1 += 'vec3 _wb=_vt*clamp(_vu.y,0.0,1.0)*(pow(_vz,_s)*(_go*1.8+0.2))*_gp;\n';
            var1 += '_wb+=_wb*25.0*clamp(_go-0.05,0.0,1.0)*_gp;\n';
            var1 += 'vec3 _wd=(1.0-_vp)*clamp(_uu.a,0.0,1.0)*_wb.rgb;\n';
        } else {
            var1 += 'vec3 _wd=vec3(0.0,0.0,0.0);\n';
        }
        var1 += 'float _wf=950.0;\n';
        var1 += 'float _wh=min(1.0,1.0-min(_lm.w/_wf,1.0));\n';
        var1 += '_wh=pow(clamp(_wh*_wh*_wh*(_wh*(_wh*6.0-15.0)+10.0),0.0,1.0),15.0);';
        var1 += 'vec3 _wi=mix(_vl.rgb,_uu.rgb*0.5,_vt);\n';
        var1 += 'vec3 _wj=mix(_vl.rgb,_vo.rgb,_vt);\n';
        var1 += 'vec4 _ir=vec4(mix(_wi,_wj,_wh)*_uu.rgb*_kj,_uu.a);\n';
        if (arg0.isEnabled(EffectType.ENVIRONMENT_CUBE) && arg0.isDisabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            var1 += '_ir.a*=(1.0-_wh*0.5);\n';
        }
        var1 += '_ir=clamp(_ir,0.0,1.0);\n';
        var1 += '_ir+=clamp(vec4(_vq.rgb,_vq.a),0.0,1.0);\n';
        var1 += '_ir+=step(1.0,_kj)*vec4(_wd,0.0);\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += '_ir.xyz=_bbs(_ir.xyz, _bal, _bam);\n';
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += '_ir=_xk(_ir,_ch,_ck,_ci);\n';
        }
        var1 += 'gl_FragColor=_ir;\n';
        var1 += '}';
        return var1;
    }

    // 789 obf: e.dlj._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_6987)) {
            if (arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                var1.push(ShaderElement.field_7020);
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
            var1.push(ShaderElement.field_7026);
            var1.push(ShaderElement.field_7027);
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1.push(ShaderElement.uFogColour);
            var1.push(ShaderElement.uFogFar);
            var1.push(ShaderElement.uFogNear);
        }
        var1.push(ShaderElement.field_7055);
        var1.push(ShaderElement.field_7056);
        var1.push(ShaderElement.field_7057);
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING)) {
            var1.push(ShaderElement.uGlobalEnvironmentMap);
            var1.push(ShaderElement.field_7054);
        }
        if (arg0.isEnabled(EffectType.REFLECTION)) {
            var1.push(ShaderElement.uReflectionMap);
        }
        if (arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            var1.push(ShaderElement.field_7042);
        }
        var1.push(ShaderElement.field_7077);
        var1.push(ShaderElement.field_7078);
        var1.push(ShaderElement.field_7079);
        var1.push(ShaderElement.field_7091);
        var1.push(ShaderElement.field_7082);
        var1.push(ShaderElement.field_7083);
        var1.push(ShaderElement.field_7076);
        var1.push(ShaderElement.field_7090);
        var1.push(ShaderElement.field_7084);
        if (arg0.isEnabled(EffectType.GLOBAL_ENVIRONMENTMAPPING) || arg0.isEnabled(EffectType.REFLECTION)) {
            var1.push(ShaderElement.field_7087);
            var1.push(ShaderElement.field_7094);
        } else {
            var1.push(ShaderElement.field_7088);
        }
        var1.push(ShaderElement.field_7089);
        return var1;
    }
}
