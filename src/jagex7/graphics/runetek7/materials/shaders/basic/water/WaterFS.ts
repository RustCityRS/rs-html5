import type { EffectList } from '../../../../effects/EffectList';
import { class_89 } from '../../../../../../unidentified/class_89';
import { class_57 } from '../../../../../../unidentified/class_57';
import { class_7 } from '../../../../../../unidentified/class_7';
import { class_55 } from '../../../../../../unidentified/class_55';
import { class_61 } from '../../../../../../unidentified/class_61';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 854 obf: bootstrap.bpj.a
// 854 obf: bootstrap.bpj
export class WaterFS {
    private constructor() {}

    // 854 obf: bootstrap.bpj._nk
    static method_241(): string {
        {
            return '';
        }
    }

    // 854 obf: bootstrap.bpj._no
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _xh;\n';
        var1 += 'varying vec4 _kr;\n';
        var1 += 'varying vec3 _xi;\n';
        if (arg0.isEnabled(EffectType.field_253)) {
            var1 += 'varying vec4 _kw;\n';
        }
        var1 += 'varying vec4 _kq;\n';
        var1 += 'varying vec4 _xj;\n';
        if (arg0.isEnabled(EffectType.field_100)) {
            var1 += class_89.method_238(arg0);
        }
        if (arg0.isEnabled(EffectType.field_305)) {
            if (arg0.isEnabled(EffectType.field_306)) {
                var1 += 'uniform vec3 _n;\n';
                var1 += 'uniform float _s;\n';
                var1 += 'uniform float _gm;\n';
                var1 += 'uniform vec3 _go;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += 'uniform sampler2D _v;\n';
            var1 += 'uniform vec3 _w;\n';
            if (arg0.isEnabled(EffectType.field_310)) {
                var1 += 'uniform sampler2D _x;\n';
                var1 += 'uniform vec3 _y;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_253)) {
            var1 += 'uniform sampler2D _bk;\n';
            var1 += 'uniform float _bg;\n';
            var1 += 'uniform vec4 _bl;\n';
        }
        var1 += 'uniform vec4 _fk;\n';
        var1 += 'uniform vec4 _fm;\n';
        var1 += 'uniform vec4 _fo;\n';
        var1 += 'uniform vec4 _gj;\n';
        var1 += 'uniform float _fu;\n';
        var1 += 'uniform float _fy;\n';
        if (arg0.isEnabled(EffectType.field_325) || arg0.isEnabled(EffectType.field_326)) {
            var1 += 'uniform float _ge;\n';
            var1 += 'uniform float _gq;\n';
        } else {
            var1 += 'uniform float _gf;\n';
        }
        var1 += 'uniform float _gh;\n';
        var1 += 'uniform vec4 _fw;\n';
        var1 += 'uniform float _fi;\n';
        var1 += 'uniform float _gi;\n';
        if (arg0.isEnabled(EffectType.field_325)) {
            var1 += 'uniform sampler2D _du;\n';
            var1 += 'uniform vec2 _dv;\n';
        }
        if (arg0.isEnabled(EffectType.field_326)) {
            var1 += 'uniform sampler2D _dw;\n';
        }
        if (arg0.isEnabled(EffectType.field_314)) {
            var1 += 'uniform vec4 _cc;\n';
            var1 += 'uniform float _cd;\n';
            var1 += 'uniform float _cf;\n';
        }
        var1 += 'uniform vec3 _dy;\n';
        var1 += 'uniform float _dz;\n';
        var1 += 'uniform float _ea;\n';
        if (arg0.isEnabled(EffectType.field_316)) {
            var1 += 'uniform samplerCube _cq;\n';
        }
        var1 += 'const float _xk=-0.1137254901960784;\n';
        var1 += 'const float _xl=0.30;\n';
        var1 += 'const vec3 _xn=vec3(-0.5,0.0,-0.5);\n';
        var1 += 'const vec3 _xo=vec3(2.0,1.0,2.0);\n';
        ('\n');
        var1 += class_61.getSource(arg0);
        var1 += class_57.getSource(arg0);
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_339);
        }
        if (arg0.isEnabled(EffectType.field_253)) {
            var1 += class_7.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_314)) {
            var1 += class_55.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_100)) {
            var1 += class_89.method_240(arg0);
        }
        var1 += 'float _xp(float _xr, float _xs, float _ka) {\n';
        var1 += '	_ka=clamp((_ka-_xr)/(_xs-_xr),0.0,1.0);\n';
        var1 += '	return _ka*_ka*_ka*(_ka*(_ka*6.0-15.0)+10.0);\n';
        var1 += '}';
        var1 += 'float _xt(vec3 _xy, vec3 _ya, float _xv, float _xx) {\n';
        var1 += '	float _yc=1.0-clamp(dot(_xy,_ya),0.0,1.0);\n';
        var1 += '	float _ye=_yc*_yc;\n';
        var1 += '	_ye*=_ye;\n';
        var1 += '	_ye*=_yc;\n';
        var1 += '	return clamp(_ye*(1.0-clamp(_xv,0.0,1.0))+_xv-_xx,0.0,1.0);\n';
        var1 += '}';
        var1 += 'void main(void) {\n';
        var1 += 'vec3 _io=_xh.xyz-_kq.xyz;\n';
        var1 += 'float _lm=0.0;\n';
        var1 += '_lm=(_dz-_kq.w)/(_dz-_ea);\n';
        var1 += '_lm=clamp(_lm,0.0,1.0);\n';
        var1 += 'vec4 _lx=vec4(mix(_kr.rgb,_dy,_lm),_kr.a);\n';
        if (arg0.isEnabled(EffectType.field_335)) {
            if (arg0.isEnabled(EffectType.field_310)) {
                var1 += 'vec4 _yg=_wn(vec4(_xj.pq,_fk.y,_fk.x),_v,_x,0.0,_w,_y).rgba;\n';
                var1 += 'vec4 _yh=_wn(vec4(_xj.pq,_fm.y,_fm.x),_v,_x,0.0,_w,_y).rgba;\n';
            } else {
                var1 += 'vec4 _yg=_wn(vec4(_xj.pq,_fk.y,_fk.x),_v,_w).rgba;\n';
                var1 += 'vec4 _yh=_wn(vec4(_xj.pq,_fm.y,_fm.x),_v,_w).rgba;\n';
            }
            var1 += 'float _yi=_xh.w;\n';
            var1 += '_yg.a*=_yi;\n';
            var1 += '_yh.a*=_yi;\n';
            var1 += 'vec4 _yj=mix(_lx,_yg,clamp(_fk.y,0.0,1.0));\n';
            var1 += 'vec4 _yl=mix(_lx,_yh,clamp(_fm.y,0.0,1.0));\n';
        } else {
            var1 += 'vec4 _yj=_lx;\n';
            var1 += 'vec4 _yl=_lx;\n';
        }
        if (arg0.isEnabled(EffectType.field_310)) {
            var1 += 'float _yn=_wn(vec4(_xj.st,_gj.y,_gj.x),_v,_x,0.0,_w,_y).r;\n';
            var1 += 'vec3 _yo=_vz(vec4(_xj.pq,_fk.z,_fk.x),_v,_x,0.0,_w,_y,1.0).rgb;\n';
            var1 += 'vec3 _yq=_vz(vec4(_xj.pq,_fm.z,_fm.x),_v,_x,0.0,_w,_y,1.0).rgb;\n';
        } else {
            var1 += 'float _yn=_wn(vec4(_xj.st,_gj.y,_gj.x),_v,_w).r;\n';
            var1 += 'vec3 _yo=_vz(vec4(_xj.pq,_fk.z,_fk.x),_v,_w,1.0).rgb;\n';
            var1 += 'vec3 _yq=_vz(vec4(_xj.pq,_fm.z,_fm.x),_v,_w,1.0).rgb;\n';
        }
        var1 += '_yo.rg+=_xk;\n';
        var1 += '_yo.rgb=_yo.rgb*2.0-1.0;\n';
        var1 += '_yo.xyz=_yo.xzy;\n';
        var1 += '_yq.rg+=_xk;\n';
        var1 += '_yq.rgb=_yq.rgb*2.0-1.0;\n';
        var1 += '_yq.xyz=_yq.xzy;\n';
        var1 += 'float _yr=mix(1.0,0.0,smoothstep(0.0,0.5,_gi));\n';
        var1 += 'float _yt=mix(0.0,1.0,smoothstep(0.5,1.0,_gi));\n';
        var1 += 'float _yu=mix(_yr,_yt,step(0.5,_gi));\n';
        var1 += 'float _yv=mix(_yu,_yn*_yu,smoothstep(0.0,0.5,_gi));\n';
        var1 += 'float _yw=mix((1.0-_yn)*_yu,_yu,smoothstep(0.5,1.0,_gi));\n';
        var1 += 'float _yy=mix(_yv,_yw,step(0.5,_gi));\n';
        var1 += '_yo=mix(_yo,_yq,_yy);\n';
        if (arg0.isEnabled(EffectType.field_325) || arg0.isEnabled(EffectType.field_326)) {
            var1 += 'vec3 _xy=normalize(mix(_xi,_yo,_ge));\n';
        } else {
            var1 += 'vec3 _xy=normalize(mix(_xi,_yo,_gf));\n';
        }
        var1 += '_yj=mix(_yj,_yl,_yy);\n';
        if (arg0.isEnabled(EffectType.field_253)) {
            var1 += 'float _kh=length(_io);\n';
            var1 += 'float _jy=_kg(vec4(_kw.xy+_xy.xz*0.009,_kw.zw),_bk,_bg,_bl,_kh);\n';
        } else {
            var1 += 'float _jy=1.0;\n';
        }
        var1 += '_io=normalize(_io);\n';
        if (arg0.isEnabled(EffectType.field_325) || arg0.isEnabled(EffectType.field_326)) {
            var1 += 'float _za=min(_kq.w,64.0)/4.0;\n';
            if (arg0.isEnabled(EffectType.field_325)) {
                var1 += 'vec4 _zc=texture2D(_du,(gl_FragCoord.xy+(_xy.xz*_za+vec2(0.0,-6.0)))*_dv);\n';
                var1 += 'vec3 _ze=reflect(vec3(-_io.x,-_io.y,_io.z),vec3(0.0,1.0,0.0));\n';
                var1 += '_zc=_zc*(_gq)+textureCube(_cq,_ze)*(1.0-_gq);\n';
                var1 += '_zc=_zc*_fy+_yj*max(0.0,1.0-(_fy)); _zc.a=0.0;\n';
            } else {
                var1 += 'vec4 _zc=vec4(0.0,0.0,0.0,0.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_326)) {
                var1 += 'vec4 _zf=texture2D(_dw,(gl_FragCoord.xy+(_xy.xz*_za+vec2(0.0,-6.0)))*_dv);\n';
            } else {
                var1 += 'vec4 _zf=vec4(0.0,0.0,0.0,0.0);\n';
            }
        } else if (arg0.isEnabled(EffectType.field_316)) {
            var1 += 'vec3 _ze=reflect(vec3(-_io.x,-_io.y,_io.z),vec3(0.0,1.0,0.0));\n';
            var1 += 'vec4 _zc=textureCube(_cq,_ze);\n';
            var1 += '_zc=_zc*_fy+_yj*max(0.0,1.0-(_fy)); _zc.a=0.0;\n';
            var1 += 'vec4 _zf=vec4(0.0,0.0,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _zc=vec4(0.0,0.0,0.0,0.0);\n';
            var1 += 'vec4 _zf=vec4(0.0,0.0,0.0,0.0);\n';
        }

        var1 += 'float _zh=max(0.0,sign(_fu))*min(1.0, 1.0-min(_kq.w/_fu,1.0));\n';
        if (arg0.isEnabled(EffectType.field_310)) {
            var1 += 'vec4 _zi=(_fw/255.0)*_wn(vec4(_xj.pq*_fo.w,_fo.y,_fo.x),_v,_x,0.0,_w,_y)*_zh;\n';
        } else {
            var1 += 'vec4 _zi=(_fw/255.0)*_wn(vec4(_xj.pq*_fo.w,_fo.y,_fo.x),_v,_w)*_zh;\n';
        }
        var1 += 'float _zj=-clamp(_gh,0.0,1.0);\n';
        var1 += 'float _zl=1.0-_xt(_xy,_io,_xl,_zj);\n';
        var1 += '_zl=_xp(0.0,1.0,_zl);\n';
        if (arg0.isEnabled(EffectType.field_306)) {
            var1 += 'vec3 _zn=normalize(_n);\n';
            var1 += 'vec3 _zo=normalize(_zn+_io);\n';
            var1 += 'float _zq=dot(_zo,_xy);\n';
            var1 += 'float _zr=clamp(_zq*0.5+0.5,0.0,1.0);\n';
            var1 += 'vec3 _zs=_zl*clamp(_zn.y,0.0,1.0)*(pow(_zr,_s)*(_gm*1.8+0.2))*_go;\n';
            var1 += '_zs+=_zs*25.0*clamp(_gm-0.05,0.0,1.0)*_go;\n';
            var1 += 'vec3 _zt=(1.0-_zh)*clamp(_yj.a,0.0,1.0)*_zs.rgb;\n';
        } else {
            var1 += 'vec3 _zt=vec3(0.0,0.0,0.0);\n';
        }
        var1 += 'float _zv=950.0;\n';
        var1 += 'float _zx=min(1.0,1.0-min(_kq.w/_zv,1.0));\n';
        var1 += '_zx=pow(clamp(_zx*_zx*_zx*(_zx*(_zx*6.0-15.0)+10.0),0.0,1.0),15.0);';
        var1 += 'vec3 _zz=mix(_zc.rgb,_yj.rgb*0.5,_zl);\n';
        var1 += 'vec3 _bab=mix(_zc.rgb,_zf.rgb,_zl);\n';
        var1 += 'vec4 _ik=vec4(mix(_zz,_bab,_zx)*_yj.rgb*_jy,_yj.a);\n';
        if (arg0.isEnabled(EffectType.field_316) && arg0.method_250(EffectType.field_325)) {
            var1 += '_ik.a*=(1.0-_zx*0.5);\n';
        }
        var1 += '_ik=clamp(_ik,0.0,1.0);\n';
        var1 += '_ik+=clamp(vec4(_zi.rgb,_zi.a),0.0,1.0);\n';
        var1 += '_ik+=step(1.0,_jy)*vec4(_zt,0.0);\n';
        if (arg0.isEnabled(EffectType.field_100)) {
            var1 += '_ik.xyz=_sv(_ik.xyz, _rl, _rn);\n';
        }
        if (arg0.isEnabled(EffectType.field_314)) {
            var1 += '_ik=_baf(_ik,_cc,_cf,_cd);\n';
        }
        var1 += 'gl_FragColor=_ik;\n';
        var1 += '}';
        return var1;
    }

    // 854 obf: bootstrap.bpj._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_305)) {
            if (arg0.isEnabled(EffectType.field_306)) {
                var1.push(ShaderElement.field_109);
                var1.push(ShaderElement.field_112);
                var1.push(ShaderElement.field_209);
                var1.push(ShaderElement.field_210);
            }
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1.push(ShaderElement.field_114);
            var1.push(ShaderElement.field_115);
            if (arg0.isEnabled(EffectType.field_310)) {
                var1.push(ShaderElement.field_116);
                var1.push(ShaderElement.field_117);
            }
        }
        if (arg0.isEnabled(EffectType.field_253)) {
            var1.push(ShaderElement.field_125);
            var1.push(ShaderElement.field_123);
            var1.push(ShaderElement.field_126);
        }
        if (arg0.isEnabled(EffectType.field_314)) {
            var1.push(ShaderElement.field_138);
            var1.push(ShaderElement.field_139);
            var1.push(ShaderElement.field_140);
        }
        var1.push(ShaderElement.field_168);
        var1.push(ShaderElement.field_169);
        var1.push(ShaderElement.field_170);
        if (arg0.isEnabled(EffectType.field_325)) {
            var1.push(ShaderElement.field_165);
            var1.push(ShaderElement.field_166);
        }
        if (arg0.isEnabled(EffectType.field_326)) {
            var1.push(ShaderElement.field_167);
        }
        if (arg0.isEnabled(EffectType.field_316)) {
            var1.push(ShaderElement.field_147);
        }
        var1.push(ShaderElement.field_193);
        var1.push(ShaderElement.field_194);
        var1.push(ShaderElement.field_195);
        var1.push(ShaderElement.field_207);
        var1.push(ShaderElement.field_198);
        var1.push(ShaderElement.field_199);
        var1.push(ShaderElement.field_192);
        var1.push(ShaderElement.field_206);
        var1.push(ShaderElement.field_200);
        if (arg0.isEnabled(EffectType.field_325) || arg0.isEnabled(EffectType.field_326)) {
            var1.push(ShaderElement.field_203);
            var1.push(ShaderElement.field_212);
        } else {
            var1.push(ShaderElement.field_204);
        }
        var1.push(ShaderElement.field_205);
        return var1;
    }
}
