import type { EffectList } from '../../../../effects/EffectList';
import { class_75 } from '../../../../../../unidentified/class_75';
import { class_45 } from '../../../../../../unidentified/class_45';
import { class_33 } from '../../../../../../unidentified/class_33';
import { class_13 } from '../../../../../../unidentified/class_13';
import { class_73 } from '../../../../../../unidentified/class_73';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 822 obf: bootstrap.gm.a
// 822 obf: bootstrap.gm
export class WaterFS {
    private constructor() {}

    // 822 obf: bootstrap.gm._nc
    static method_214(): string {
        {
            return '';
        }
    }

    // 822 obf: bootstrap.gm._ng
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _wl;\n';
        var1 += 'varying vec4 _kk;\n';
        var1 += 'varying vec3 _wn;\n';
        if (arg0.isEnabled(EffectType.field_126)) {
            var1 += 'varying vec4 _ko;\n';
        }
        var1 += 'varying vec4 _ki;\n';
        var1 += 'varying vec4 _wp;\n';
        if (arg0.isEnabled(EffectType.field_149)) {
            var1 += class_75.method_221(arg0);
        }
        if (arg0.isEnabled(EffectType.field_120)) {
            if (arg0.isEnabled(EffectType.field_121)) {
                var1 += 'uniform vec3 _m;\n';
                var1 += 'uniform float _q;\n';
                var1 += 'uniform float _gd;\n';
                var1 += 'uniform vec3 _gf;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += 'uniform sampler2D _t;\n';
            var1 += 'uniform vec3 _v;\n';
            if (arg0.isEnabled(EffectType.field_125)) {
                var1 += 'uniform sampler2D _x;\n';
                var1 += 'uniform vec3 _z;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_126)) {
            var1 += 'uniform sampler2D _bk;\n';
            var1 += 'uniform float _bh;\n';
            var1 += 'uniform vec4 _bm;\n';
        }
        var1 += 'uniform vec4 _fg;\n';
        var1 += 'uniform vec4 _fi;\n';
        var1 += 'uniform vec4 _fj;\n';
        var1 += 'uniform vec4 _ga;\n';
        var1 += 'uniform float _fn;\n';
        var1 += 'uniform float _fp;\n';
        if (arg0.isEnabled(EffectType.field_143) || arg0.isEnabled(EffectType.field_144)) {
            var1 += 'uniform float _ft;\n';
            var1 += 'uniform float _gi;\n';
        } else {
            var1 += 'uniform float _fv;\n';
        }
        var1 += 'uniform float _fw;\n';
        var1 += 'uniform vec4 _fo;\n';
        var1 += 'uniform float _ff;\n';
        var1 += 'uniform float _fy;\n';
        if (arg0.isEnabled(EffectType.field_143)) {
            var1 += 'uniform sampler2D _do;\n';
            var1 += 'uniform vec2 _dp;\n';
        }
        if (arg0.isEnabled(EffectType.field_144)) {
            var1 += 'uniform sampler2D _dr;\n';
        }
        if (arg0.isEnabled(EffectType.field_131)) {
            var1 += 'uniform vec4 _cc;\n';
            var1 += 'uniform float _cd;\n';
            var1 += 'uniform float _ce;\n';
        }
        var1 += 'uniform vec3 _ds;\n';
        var1 += 'uniform float _du;\n';
        var1 += 'uniform float _dv;\n';
        if (arg0.isEnabled(EffectType.field_134)) {
            var1 += 'uniform samplerCube _cp;\n';
        }
        var1 += 'const float _wr=-0.1137254901960784;\n';
        var1 += 'const float _ws=0.30;\n';
        var1 += 'const vec3 _wt=vec3(-0.5,0.0,-0.5);\n';
        var1 += 'const vec3 _wu=vec3(2.0,1.0,2.0);\n';
        ('\n');
        var1 += class_33.getSource(arg0);
        var1 += class_13.getSource(arg0);
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_64);
        }
        if (arg0.isEnabled(EffectType.field_126)) {
            var1 += class_73.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_131)) {
            var1 += class_45.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_149)) {
            var1 += class_75.method_223(arg0);
        }
        var1 += 'float _ww(float _wy, float _xa, float _jr) {\n';
        var1 += '	_jr=clamp((_jr-_wy)/(_xa-_wy),0.0,1.0);\n';
        var1 += '	return _jr*_jr*_jr*(_jr*(_jr*6.0-15.0)+10.0);\n';
        var1 += '}';
        var1 += 'float _xb(vec3 _xf, vec3 _xg, float _xc, float _xe) {\n';
        var1 += '	float _xh=1.0-clamp(dot(_xf,_xg),0.0,1.0);\n';
        var1 += '	float _xj=_xh*_xh;\n';
        var1 += '	_xj*=_xj;\n';
        var1 += '	_xj*=_xh;\n';
        var1 += '	return clamp(_xj*(1.0-clamp(_xc,0.0,1.0))+_xc-_xe,0.0,1.0);\n';
        var1 += '}';
        var1 += 'void main(void) {\n';
        var1 += 'vec3 _ie=_wl.xyz-_ki.xyz;\n';
        var1 += 'float _lh=0.0;\n';
        var1 += '_lh=(_du-_ki.w)/(_du-_dv);\n';
        var1 += '_lh=clamp(_lh,0.0,1.0);\n';
        var1 += 'vec4 _lr=vec4(mix(_kk.rgb,_ds,_lh),_kk.a);\n';
        if (arg0.isEnabled(EffectType.field_155)) {
            if (arg0.isEnabled(EffectType.field_125)) {
                var1 += 'vec4 _xl=_vv(vec4(_wp.pq,_fg.y,_fg.x),_t,_x,0.0,_v,_z).rgba;\n';
                var1 += 'vec4 _xn=_vv(vec4(_wp.pq,_fi.y,_fi.x),_t,_x,0.0,_v,_z).rgba;\n';
            } else {
                var1 += 'vec4 _xl=_vv(vec4(_wp.pq,_fg.y,_fg.x),_t,_v).rgba;\n';
                var1 += 'vec4 _xn=_vv(vec4(_wp.pq,_fi.y,_fi.x),_t,_v).rgba;\n';
            }
            var1 += 'float _xp=_wl.w;\n';
            var1 += '_xl.a*=_xp;\n';
            var1 += '_xn.a*=_xp;\n';
            var1 += 'vec4 _xq=mix(_lr,_xl,clamp(_fg.y,0.0,1.0));\n';
            var1 += 'vec4 _xs=mix(_lr,_xn,clamp(_fi.y,0.0,1.0));\n';
        } else {
            var1 += 'vec4 _xq=_lr;\n';
            var1 += 'vec4 _xs=_lr;\n';
        }
        if (arg0.isEnabled(EffectType.field_125)) {
            var1 += 'float _xu=_vv(vec4(_wp.st,_ga.y,_ga.x),_t,_x,0.0,_v,_z).r;\n';
            var1 += 'vec3 _xv=_vj(vec4(_wp.pq,_fg.z,_fg.x),_t,_x,0.0,_v,_z,1.0).rgb;\n';
            var1 += 'vec3 _xw=_vj(vec4(_wp.pq,_fi.z,_fi.x),_t,_x,0.0,_v,_z,1.0).rgb;\n';
        } else {
            var1 += 'float _xu=_vv(vec4(_wp.st,_ga.y,_ga.x),_t,_v).r;\n';
            var1 += 'vec3 _xv=_vj(vec4(_wp.pq,_fg.z,_fg.x),_t,_v,1.0).rgb;\n';
            var1 += 'vec3 _xw=_vj(vec4(_wp.pq,_fi.z,_fi.x),_t,_v,1.0).rgb;\n';
        }
        var1 += '_xv.rg+=_wr;\n';
        var1 += '_xv.rgb=_xv.rgb*2.0-1.0;\n';
        var1 += '_xv.xyz=_xv.xzy;\n';
        var1 += '_xw.rg+=_wr;\n';
        var1 += '_xw.rgb=_xw.rgb*2.0-1.0;\n';
        var1 += '_xw.xyz=_xw.xzy;\n';
        var1 += 'float _xx=mix(1.0,0.0,smoothstep(0.0,0.5,_fy));\n';
        var1 += 'float _xz=mix(0.0,1.0,smoothstep(0.5,1.0,_fy));\n';
        var1 += 'float _ya=mix(_xx,_xz,step(0.5,_fy));\n';
        var1 += 'float _yb=mix(_ya,_xu*_ya,smoothstep(0.0,0.5,_fy));\n';
        var1 += 'float _yd=mix((1.0-_xu)*_ya,_ya,smoothstep(0.5,1.0,_fy));\n';
        var1 += 'float _ye=mix(_yb,_yd,step(0.5,_fy));\n';
        var1 += '_xv=mix(_xv,_xw,_ye);\n';
        if (arg0.isEnabled(EffectType.field_143) || arg0.isEnabled(EffectType.field_144)) {
            var1 += 'vec3 _xf=normalize(mix(_wn,_xv,_ft));\n';
        } else {
            var1 += 'vec3 _xf=normalize(mix(_wn,_xv,_fv));\n';
        }
        var1 += '_xq=mix(_xq,_xs,_ye);\n';
        if (arg0.isEnabled(EffectType.field_126)) {
            var1 += 'float _ka=length(_ie);\n';
            var1 += 'float _jo=_jz(vec4(_ko.xy+_xf.xz*0.009,_ko.zw),_bk,_bh,_bm,_ka);\n';
        } else {
            var1 += 'float _jo=1.0;\n';
        }
        var1 += '_ie=normalize(_ie);\n';
        if (arg0.isEnabled(EffectType.field_143) || arg0.isEnabled(EffectType.field_144)) {
            var1 += 'float _yf=min(_ki.w,64.0)/4.0;\n';
            if (arg0.isEnabled(EffectType.field_143)) {
                var1 += 'vec4 _yg=texture2D(_do,(gl_FragCoord.xy+(_xf.xz*_yf+vec2(0.0,-6.0)))*_dp);\n';
                var1 += 'vec3 _yi=reflect(vec3(-_ie.x,-_ie.y,_ie.z),vec3(0.0,1.0,0.0));\n';
                var1 += '_yg=_yg*(_gi)+textureCube(_cp,_yi)*(1.0-_gi);\n';
                var1 += '_yg=_yg*_fp+_xq*max(0.0,1.0-(_fp)); _yg.a=0.0;\n';
            } else {
                var1 += 'vec4 _yg=vec4(0.0,0.0,0.0,0.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_144)) {
                var1 += 'vec4 _yj=texture2D(_dr,(gl_FragCoord.xy+(_xf.xz*_yf+vec2(0.0,-6.0)))*_dp);\n';
            } else {
                var1 += 'vec4 _yj=vec4(0.0,0.0,0.0,0.0);\n';
            }
        } else if (arg0.isEnabled(EffectType.field_134)) {
            var1 += 'vec3 _yi=reflect(vec3(-_ie.x,-_ie.y,_ie.z),vec3(0.0,1.0,0.0));\n';
            var1 += 'vec4 _yg=textureCube(_cp,_yi);\n';
            var1 += '_yg=_yg*_fp+_xq*max(0.0,1.0-(_fp)); _yg.a=0.0;\n';
            var1 += 'vec4 _yj=vec4(0.0,0.0,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _yg=vec4(0.0,0.0,0.0,0.0);\n';
            var1 += 'vec4 _yj=vec4(0.0,0.0,0.0,0.0);\n';
        }

        var1 += 'float _yk=max(0.0,sign(_fn))*min(1.0, 1.0-min(_ki.w/_fn,1.0));\n';
        if (arg0.isEnabled(EffectType.field_125)) {
            var1 += 'vec4 _ym=(_fo/255.0)*_vv(vec4(_wp.pq*_fj.w,_fj.y,_fj.x),_t,_x,0.0,_v,_z)*_yk;\n';
        } else {
            var1 += 'vec4 _ym=(_fo/255.0)*_vv(vec4(_wp.pq*_fj.w,_fj.y,_fj.x),_t,_v)*_yk;\n';
        }
        var1 += 'float _yn=-clamp(_fw,0.0,1.0);\n';
        var1 += 'float _yp=1.0-_xb(_xf,_ie,_ws,_yn);\n';
        var1 += '_yp=_ww(0.0,1.0,_yp);\n';
        if (arg0.isEnabled(EffectType.field_121)) {
            var1 += 'vec3 _yq=normalize(_m);\n';
            var1 += 'vec3 _yr=normalize(_yq+_ie);\n';
            var1 += 'float _ys=dot(_yr,_xf);\n';
            var1 += 'float _yt=clamp(_ys*0.5+0.5,0.0,1.0);\n';
            var1 += 'vec3 _yu=_yp*clamp(_yq.y,0.0,1.0)*(pow(_yt,_q)*(_gd*1.8+0.2))*_gf;\n';
            var1 += '_yu+=_yu*25.0*clamp(_gd-0.05,0.0,1.0)*_gf;\n';
            var1 += 'vec3 _yw=(1.0-_yk)*clamp(_xq.a,0.0,1.0)*_yu.rgb;\n';
        } else {
            var1 += 'vec3 _yw=vec3(0.0,0.0,0.0);\n';
        }
        var1 += 'float _yy=950.0;\n';
        var1 += 'float _za=min(1.0,1.0-min(_ki.w/_yy,1.0));\n';
        var1 += '_za=pow(clamp(_za*_za*_za*(_za*(_za*6.0-15.0)+10.0),0.0,1.0),15.0);';
        var1 += 'vec3 _zc=mix(_yg.rgb,_xq.rgb*0.5,_yp);\n';
        var1 += 'vec3 _zd=mix(_yg.rgb,_yj.rgb,_yp);\n';
        var1 += 'vec4 _ib=vec4(mix(_zc,_zd,_za)*_xq.rgb*_jo,_xq.a);\n';
        if (arg0.isEnabled(EffectType.field_134) && arg0.method_269(EffectType.field_143)) {
            var1 += '_ib.a*=(1.0-_za*0.5);\n';
        }
        var1 += '_ib=clamp(_ib,0.0,1.0);\n';
        var1 += '_ib+=clamp(vec4(_ym.rgb,_ym.a),0.0,1.0);\n';
        var1 += '_ib+=step(1.0,_jo)*vec4(_yw,0.0);\n';
        if (arg0.isEnabled(EffectType.field_149)) {
            var1 += '_ib.xyz=_sj(_ib.xyz, _rb, _rc);\n';
        }
        if (arg0.isEnabled(EffectType.field_131)) {
            var1 += '_ib=_zi(_ib,_cc,_ce,_cd);\n';
        }
        var1 += 'gl_FragColor=_ib;\n';
        var1 += '}';
        return var1;
    }

    // 822 obf: bootstrap.gm._ni
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_120)) {
            if (arg0.isEnabled(EffectType.field_121)) {
                var1.push(ShaderElement.field_251);
                var1.push(ShaderElement.field_254);
                var1.push(ShaderElement.field_351);
                var1.push(ShaderElement.field_352);
            }
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1.push(ShaderElement.field_256);
            var1.push(ShaderElement.field_257);
            if (arg0.isEnabled(EffectType.field_125)) {
                var1.push(ShaderElement.field_258);
                var1.push(ShaderElement.field_259);
            }
        }
        if (arg0.isEnabled(EffectType.field_126)) {
            var1.push(ShaderElement.field_267);
            var1.push(ShaderElement.field_265);
            var1.push(ShaderElement.field_268);
        }
        if (arg0.isEnabled(EffectType.field_131)) {
            var1.push(ShaderElement.field_280);
            var1.push(ShaderElement.field_281);
            var1.push(ShaderElement.field_282);
        }
        var1.push(ShaderElement.field_310);
        var1.push(ShaderElement.field_311);
        var1.push(ShaderElement.field_312);
        if (arg0.isEnabled(EffectType.field_143)) {
            var1.push(ShaderElement.field_307);
            var1.push(ShaderElement.field_308);
        }
        if (arg0.isEnabled(EffectType.field_144)) {
            var1.push(ShaderElement.field_309);
        }
        if (arg0.isEnabled(EffectType.field_134)) {
            var1.push(ShaderElement.field_289);
        }
        var1.push(ShaderElement.field_335);
        var1.push(ShaderElement.field_336);
        var1.push(ShaderElement.field_337);
        var1.push(ShaderElement.field_349);
        var1.push(ShaderElement.field_340);
        var1.push(ShaderElement.field_341);
        var1.push(ShaderElement.field_334);
        var1.push(ShaderElement.field_348);
        var1.push(ShaderElement.field_342);
        if (arg0.isEnabled(EffectType.field_143) || arg0.isEnabled(EffectType.field_144)) {
            var1.push(ShaderElement.field_345);
            var1.push(ShaderElement.field_354);
        } else {
            var1.push(ShaderElement.field_346);
        }
        var1.push(ShaderElement.field_347);
        return var1;
    }
}
