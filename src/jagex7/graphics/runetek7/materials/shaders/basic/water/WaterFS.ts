import type { EffectList } from '../../../../effects/EffectList';
import { class_41 } from '../../../../../../unidentified/class_41';
import { class_7 } from '../../../../../../unidentified/class_7';
import { class_19 } from '../../../../../../unidentified/class_19';
import { class_25 } from '../../../../../../unidentified/class_25';
import { class_115 } from '../../../../../../unidentified/class_115';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 855 obf: bootstrap.te.a
// 855 obf: bootstrap.te
export class WaterFS {
    private constructor() {}

    // 855 obf: bootstrap.te._ni
    static method_357(): string {
        {
            return '';
        }
    }

    // 855 obf: bootstrap.te._nk
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _xc;\n';
        var1 += 'varying vec4 _kz;\n';
        var1 += 'varying vec3 _xe;\n';
        if (arg0.isEnabled(EffectType.field_103)) {
            var1 += 'varying vec4 _ld;\n';
        }
        var1 += 'varying vec4 _ky;\n';
        var1 += 'varying vec4 _xg;\n';
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 += class_7.method_365(arg0);
        }
        if (arg0.isEnabled(EffectType.field_622)) {
            if (arg0.isEnabled(EffectType.field_623)) {
                var1 += 'uniform vec3 _n;\n';
                var1 += 'uniform float _r;\n';
                var1 += 'uniform float _gp;\n';
                var1 += 'uniform vec3 _gq;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += 'uniform sampler2D _u;\n';
            var1 += 'uniform vec3 _v;\n';
            if (arg0.isEnabled(EffectType.field_627)) {
                var1 += 'uniform sampler2D _w;\n';
                var1 += 'uniform vec3 _x;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_103)) {
            var1 += 'uniform sampler2D _bl;\n';
            var1 += 'uniform float _bh;\n';
            var1 += 'uniform vec4 _bm;\n';
        }
        var1 += 'uniform vec4 _fr;\n';
        var1 += 'uniform vec4 _fs;\n';
        var1 += 'uniform vec4 _fu;\n';
        var1 += 'uniform vec4 _gl;\n';
        var1 += 'uniform float _fy;\n';
        var1 += 'uniform float _ga;\n';
        if (arg0.isEnabled(EffectType.field_644) || arg0.isEnabled(EffectType.field_645)) {
            var1 += 'uniform float _gf;\n';
            var1 += 'uniform float _gu;\n';
        } else {
            var1 += 'uniform float _gg;\n';
        }
        var1 += 'uniform float _gh;\n';
        var1 += 'uniform vec4 _fz;\n';
        var1 += 'uniform float _fp;\n';
        var1 += 'uniform float _gj;\n';
        if (arg0.isEnabled(EffectType.field_644)) {
            var1 += 'uniform sampler2D _dz;\n';
            var1 += 'uniform vec2 _eb;\n';
        }
        if (arg0.isEnabled(EffectType.field_645)) {
            var1 += 'uniform sampler2D _ed;\n';
        }
        if (arg0.isEnabled(EffectType.field_632)) {
            var1 += 'uniform vec4 _ch;\n';
            var1 += 'uniform float _ci;\n';
            var1 += 'uniform float _ck;\n';
        }
        var1 += 'uniform vec3 _ee;\n';
        var1 += 'uniform float _eg;\n';
        var1 += 'uniform float _eh;\n';
        if (arg0.isEnabled(EffectType.field_635)) {
            var1 += 'uniform samplerCube _cw;\n';
        }
        var1 += 'const float _xi=-0.1137254901960784;\n';
        var1 += 'const float _xj=0.30;\n';
        var1 += 'const vec3 _xk=vec3(-0.5,0.0,-0.5);\n';
        var1 += 'const vec3 _xl=vec3(2.0,1.0,2.0);\n';
        ('\n');
        var1 += class_115.getSource(arg0);
        var1 += class_41.getSource(arg0);
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_42);
        }
        if (arg0.isEnabled(EffectType.field_103)) {
            var1 += class_25.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_632)) {
            var1 += class_19.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 += class_7.method_367(arg0);
        }
        var1 += 'float _xm(float _xn, float _xp, float _kf) {\n';
        var1 += '	_kf=clamp((_kf-_xn)/(_xp-_xn),0.0,1.0);\n';
        var1 += '	return _kf*_kf*_kf*(_kf*(_kf*6.0-15.0)+10.0);\n';
        var1 += '}';
        var1 += 'float _xq(vec3 _xv, vec3 _xx, float _xr, float _xt) {\n';
        var1 += '	float _xy=1.0-clamp(dot(_xv,_xx),0.0,1.0);\n';
        var1 += '	float _xz=_xy*_xy;\n';
        var1 += '	_xz*=_xz;\n';
        var1 += '	_xz*=_xy;\n';
        var1 += '	return clamp(_xz*(1.0-clamp(_xr,0.0,1.0))+_xr-_xt,0.0,1.0);\n';
        var1 += '}';
        var1 += 'void main(void) {\n';
        var1 += 'vec3 _is=_xc.xyz-_ky.xyz;\n';
        var1 += 'float _lr=0.0;\n';
        var1 += '_lr=(_eg-_ky.w)/(_eg-_eh);\n';
        var1 += '_lr=clamp(_lr,0.0,1.0);\n';
        var1 += 'vec4 _ma=vec4(mix(_kz.rgb,_ee,_lr),_kz.a);\n';
        if (arg0.isEnabled(EffectType.field_656)) {
            if (arg0.isEnabled(EffectType.field_627)) {
                var1 += 'vec4 _ya=_wk(vec4(_xg.pq,_fr.y,_fr.x),_u,_w,0.0,_v,_x).rgba;\n';
                var1 += 'vec4 _yb=_wk(vec4(_xg.pq,_fs.y,_fs.x),_u,_w,0.0,_v,_x).rgba;\n';
            } else {
                var1 += 'vec4 _ya=_wk(vec4(_xg.pq,_fr.y,_fr.x),_u,_v).rgba;\n';
                var1 += 'vec4 _yb=_wk(vec4(_xg.pq,_fs.y,_fs.x),_u,_v).rgba;\n';
            }
            var1 += 'float _yd=_xc.w;\n';
            var1 += '_ya.a*=_yd;\n';
            var1 += '_yb.a*=_yd;\n';
            var1 += 'vec4 _ye=mix(_ma,_ya,clamp(_fr.y,0.0,1.0));\n';
            var1 += 'vec4 _yf=mix(_ma,_yb,clamp(_fs.y,0.0,1.0));\n';
        } else {
            var1 += 'vec4 _ye=_ma;\n';
            var1 += 'vec4 _yf=_ma;\n';
        }
        if (arg0.isEnabled(EffectType.field_627)) {
            var1 += 'float _yg=_wk(vec4(_xg.st,_gl.y,_gl.x),_u,_w,0.0,_v,_x).r;\n';
            var1 += 'vec3 _yh=_vy(vec4(_xg.pq,_fr.z,_fr.x),_u,_w,0.0,_v,_x,1.0).rgb;\n';
            var1 += 'vec3 _yj=_vy(vec4(_xg.pq,_fs.z,_fs.x),_u,_w,0.0,_v,_x,1.0).rgb;\n';
        } else {
            var1 += 'float _yg=_wk(vec4(_xg.st,_gl.y,_gl.x),_u,_v).r;\n';
            var1 += 'vec3 _yh=_vy(vec4(_xg.pq,_fr.z,_fr.x),_u,_v,1.0).rgb;\n';
            var1 += 'vec3 _yj=_vy(vec4(_xg.pq,_fs.z,_fs.x),_u,_v,1.0).rgb;\n';
        }
        var1 += '_yh.rg+=_xi;\n';
        var1 += '_yh.rgb=_yh.rgb*2.0-1.0;\n';
        var1 += '_yh.xyz=_yh.xzy;\n';
        var1 += '_yj.rg+=_xi;\n';
        var1 += '_yj.rgb=_yj.rgb*2.0-1.0;\n';
        var1 += '_yj.xyz=_yj.xzy;\n';
        var1 += 'float _yl=mix(1.0,0.0,smoothstep(0.0,0.5,_gj));\n';
        var1 += 'float _ym=mix(0.0,1.0,smoothstep(0.5,1.0,_gj));\n';
        var1 += 'float _yo=mix(_yl,_ym,step(0.5,_gj));\n';
        var1 += 'float _yp=mix(_yo,_yg*_yo,smoothstep(0.0,0.5,_gj));\n';
        var1 += 'float _yq=mix((1.0-_yg)*_yo,_yo,smoothstep(0.5,1.0,_gj));\n';
        var1 += 'float _ys=mix(_yp,_yq,step(0.5,_gj));\n';
        var1 += '_yh=mix(_yh,_yj,_ys);\n';
        if (arg0.isEnabled(EffectType.field_644) || arg0.isEnabled(EffectType.field_645)) {
            var1 += 'vec3 _xv=normalize(mix(_xe,_yh,_gf));\n';
        } else {
            var1 += 'vec3 _xv=normalize(mix(_xe,_yh,_gg));\n';
        }
        var1 += '_ye=mix(_ye,_yf,_ys);\n';
        if (arg0.isEnabled(EffectType.field_103)) {
            var1 += 'float _ko=length(_is);\n';
            var1 += 'float _kb=_km(vec4(_ld.xy+_xv.xz*0.009,_ld.zw),_bl,_bh,_bm,_ko);\n';
        } else {
            var1 += 'float _kb=1.0;\n';
        }
        var1 += '_is=normalize(_is);\n';
        if (arg0.isEnabled(EffectType.field_644) || arg0.isEnabled(EffectType.field_645)) {
            var1 += 'float _yt=min(_ky.w,64.0)/4.0;\n';
            if (arg0.isEnabled(EffectType.field_644)) {
                var1 += 'vec4 _yu=texture2D(_dz,(gl_FragCoord.xy+(_xv.xz*_yt+vec2(0.0,-6.0)))*_eb);\n';
                var1 += 'vec3 _yw=reflect(vec3(-_is.x,-_is.y,_is.z),vec3(0.0,1.0,0.0));\n';
                var1 += '_yu=_yu*(_gu)+textureCube(_cw,_yw)*(1.0-_gu);\n';
                var1 += '_yu=_yu*_ga+_ye*max(0.0,1.0-(_ga)); _yu.a=0.0;\n';
            } else {
                var1 += 'vec4 _yu=vec4(0.0,0.0,0.0,0.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_645)) {
                var1 += 'vec4 _yx=texture2D(_ed,(gl_FragCoord.xy+(_xv.xz*_yt+vec2(0.0,-6.0)))*_eb);\n';
            } else {
                var1 += 'vec4 _yx=vec4(0.0,0.0,0.0,0.0);\n';
            }
        } else if (arg0.isEnabled(EffectType.field_635)) {
            var1 += 'vec3 _yw=reflect(vec3(-_is.x,-_is.y,_is.z),vec3(0.0,1.0,0.0));\n';
            var1 += 'vec4 _yu=textureCube(_cw,_yw);\n';
            var1 += '_yu=_yu*_ga+_ye*max(0.0,1.0-(_ga)); _yu.a=0.0;\n';
            var1 += 'vec4 _yx=vec4(0.0,0.0,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _yu=vec4(0.0,0.0,0.0,0.0);\n';
            var1 += 'vec4 _yx=vec4(0.0,0.0,0.0,0.0);\n';
        }

        var1 += 'float _yz=max(0.0,sign(_fy))*min(1.0, 1.0-min(_ky.w/_fy,1.0));\n';
        if (arg0.isEnabled(EffectType.field_627)) {
            var1 += 'vec4 _zb=(_fz/255.0)*_wk(vec4(_xg.pq*_fu.w,_fu.y,_fu.x),_u,_w,0.0,_v,_x)*_yz;\n';
        } else {
            var1 += 'vec4 _zb=(_fz/255.0)*_wk(vec4(_xg.pq*_fu.w,_fu.y,_fu.x),_u,_v)*_yz;\n';
        }
        var1 += 'float _zd=-clamp(_gh,0.0,1.0);\n';
        var1 += 'float _ze=1.0-_xq(_xv,_is,_xj,_zd);\n';
        var1 += '_ze=_xm(0.0,1.0,_ze);\n';
        if (arg0.isEnabled(EffectType.field_623)) {
            var1 += 'vec3 _zf=normalize(_n);\n';
            var1 += 'vec3 _zg=normalize(_zf+_is);\n';
            var1 += 'float _zi=dot(_zg,_xv);\n';
            var1 += 'float _zk=clamp(_zi*0.5+0.5,0.0,1.0);\n';
            var1 += 'vec3 _zm=_ze*clamp(_zf.y,0.0,1.0)*(pow(_zk,_r)*(_gp*1.8+0.2))*_gq;\n';
            var1 += '_zm+=_zm*25.0*clamp(_gp-0.05,0.0,1.0)*_gq;\n';
            var1 += 'vec3 _zo=(1.0-_yz)*clamp(_ye.a,0.0,1.0)*_zm.rgb;\n';
        } else {
            var1 += 'vec3 _zo=vec3(0.0,0.0,0.0);\n';
        }
        var1 += 'float _zp=950.0;\n';
        var1 += 'float _zq=min(1.0,1.0-min(_ky.w/_zp,1.0));\n';
        var1 += '_zq=pow(clamp(_zq*_zq*_zq*(_zq*(_zq*6.0-15.0)+10.0),0.0,1.0),15.0);';
        var1 += 'vec3 _zs=mix(_yu.rgb,_ye.rgb*0.5,_ze);\n';
        var1 += 'vec3 _zu=mix(_yu.rgb,_yx.rgb,_ze);\n';
        var1 += 'vec4 _ip=vec4(mix(_zs,_zu,_zq)*_ye.rgb*_kb,_ye.a);\n';
        if (arg0.isEnabled(EffectType.field_635) && arg0.method_388(EffectType.field_644)) {
            var1 += '_ip.a*=(1.0-_zq*0.5);\n';
        }
        var1 += '_ip=clamp(_ip,0.0,1.0);\n';
        var1 += '_ip+=clamp(vec4(_zb.rgb,_zb.a),0.0,1.0);\n';
        var1 += '_ip+=step(1.0,_kb)*vec4(_zo,0.0);\n';
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 += '_ip.xyz=_sr(_ip.xyz, _re, _rf);\n';
        }
        if (arg0.isEnabled(EffectType.field_632)) {
            var1 += '_ip=_zx(_ip,_ch,_ck,_ci);\n';
        }
        var1 += 'gl_FragColor=_ip;\n';
        var1 += '}';
        return var1;
    }

    // 855 obf: bootstrap.te._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_622)) {
            if (arg0.isEnabled(EffectType.field_623)) {
                var1.push(ShaderElement.field_179);
                var1.push(ShaderElement.field_182);
                var1.push(ShaderElement.field_279);
                var1.push(ShaderElement.field_280);
            }
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1.push(ShaderElement.field_184);
            var1.push(ShaderElement.field_185);
            if (arg0.isEnabled(EffectType.field_627)) {
                var1.push(ShaderElement.field_186);
                var1.push(ShaderElement.field_187);
            }
        }
        if (arg0.isEnabled(EffectType.field_103)) {
            var1.push(ShaderElement.field_195);
            var1.push(ShaderElement.field_193);
            var1.push(ShaderElement.field_196);
        }
        if (arg0.isEnabled(EffectType.field_632)) {
            var1.push(ShaderElement.field_208);
            var1.push(ShaderElement.field_209);
            var1.push(ShaderElement.field_210);
        }
        var1.push(ShaderElement.field_238);
        var1.push(ShaderElement.field_239);
        var1.push(ShaderElement.field_240);
        if (arg0.isEnabled(EffectType.field_644)) {
            var1.push(ShaderElement.field_235);
            var1.push(ShaderElement.field_236);
        }
        if (arg0.isEnabled(EffectType.field_645)) {
            var1.push(ShaderElement.field_237);
        }
        if (arg0.isEnabled(EffectType.field_635)) {
            var1.push(ShaderElement.field_217);
        }
        var1.push(ShaderElement.field_263);
        var1.push(ShaderElement.field_264);
        var1.push(ShaderElement.field_265);
        var1.push(ShaderElement.field_277);
        var1.push(ShaderElement.field_268);
        var1.push(ShaderElement.field_269);
        var1.push(ShaderElement.field_262);
        var1.push(ShaderElement.field_276);
        var1.push(ShaderElement.field_270);
        if (arg0.isEnabled(EffectType.field_644) || arg0.isEnabled(EffectType.field_645)) {
            var1.push(ShaderElement.field_273);
            var1.push(ShaderElement.field_282);
        } else {
            var1.push(ShaderElement.field_274);
        }
        var1.push(ShaderElement.field_275);
        return var1;
    }
}
