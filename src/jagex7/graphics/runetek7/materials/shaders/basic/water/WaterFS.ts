import type { EffectList } from '../../../../effects/EffectList';
import { class_108 } from '../../../../../../unidentified/class_108';
import { class_91 } from '../../../../../../unidentified/class_91';
import { class_27 } from '../../../../../../unidentified/class_27';
import { class_119 } from '../../../../../../unidentified/class_119';
import { class_151 } from '../../../../../../unidentified/class_151';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 783 obf: bootstrap.cap.a
// 783 obf: bootstrap.cap
export class WaterFS {
    private constructor() {}

    // 783 obf: bootstrap.cap._mw
    static method_201(): string {
        {
            return '';
        }
    }

    // 783 obf: bootstrap.cap._mz
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _wz;\n';
        var1 += 'varying vec4 _ku;\n';
        var1 += 'varying vec3 _xb;\n';
        if (arg0.isEnabled(EffectType.field_151)) {
            var1 += 'varying vec4 _ky;\n';
        }
        var1 += 'varying vec4 _kt;\n';
        var1 += 'varying vec4 _xc;\n';
        if (arg0.isEnabled(EffectType.field_382)) {
            var1 += class_151.method_670(arg0);
        }
        if (arg0.isEnabled(EffectType.field_396)) {
            if (arg0.isEnabled(EffectType.field_397)) {
                var1 += 'uniform vec3 _q;\n';
                var1 += 'uniform float _v;\n';
                var1 += 'uniform float _gh;\n';
                var1 += 'uniform vec3 _gj;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += 'uniform sampler2D _y;\n';
            var1 += 'uniform vec3 _z;\n';
            if (arg0.isEnabled(EffectType.field_401)) {
                var1 += 'uniform sampler2D _ba;\n';
                var1 += 'uniform vec3 _bc;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_151)) {
            var1 += 'uniform sampler2D _bp;\n';
            var1 += 'uniform float _bm;\n';
            var1 += 'uniform vec4 _br;\n';
        }
        var1 += 'uniform vec4 _fm;\n';
        var1 += 'uniform vec4 _fn;\n';
        var1 += 'uniform vec4 _fo;\n';
        var1 += 'uniform vec4 _ge;\n';
        var1 += 'uniform float _fs;\n';
        var1 += 'uniform float _fv;\n';
        if (arg0.isEnabled(EffectType.field_416) || arg0.isEnabled(EffectType.field_417)) {
            var1 += 'uniform float _fz;\n';
            var1 += 'uniform float _gn;\n';
        } else {
            var1 += 'uniform float _ga;\n';
        }
        var1 += 'uniform float _gb;\n';
        var1 += 'uniform vec4 _fu;\n';
        var1 += 'uniform float _fl;\n';
        var1 += 'uniform float _gc;\n';
        if (arg0.isEnabled(EffectType.field_416)) {
            var1 += 'uniform sampler2D _dz;\n';
            var1 += 'uniform vec2 _ea;\n';
        }
        if (arg0.isEnabled(EffectType.field_417)) {
            var1 += 'uniform sampler2D _eb;\n';
        }
        if (arg0.isEnabled(EffectType.field_405)) {
            var1 += 'uniform vec4 _ci;\n';
            var1 += 'uniform float _cj;\n';
            var1 += 'uniform float _ck;\n';
        }
        var1 += 'uniform vec3 _ed;\n';
        var1 += 'uniform float _ef;\n';
        var1 += 'uniform float _eg;\n';
        if (arg0.isEnabled(EffectType.field_407)) {
            var1 += 'uniform samplerCube _cv;\n';
        }
        var1 += 'const float _xe=-0.1137254901960784;\n';
        var1 += 'const float _xf=0.30;\n';
        var1 += 'const vec3 _xg=vec3(-0.5,0.0,-0.5);\n';
        var1 += 'const vec3 _xi=vec3(2.0,1.0,2.0);\n';
        ('\n');
        var1 += class_108.getSource(arg0);
        var1 += class_27.getSource(arg0);
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_847);
        }
        if (arg0.isEnabled(EffectType.field_151)) {
            var1 += class_91.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_405)) {
            var1 += class_119.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_382)) {
            var1 += class_151.method_672(arg0);
        }
        var1 += 'float _xj(float _xl, float _xm, float _kb) {\n';
        var1 += '	_kb=clamp((_kb-_xl)/(_xm-_xl),0.0,1.0);\n';
        var1 += '	return _kb*_kb*_kb*(_kb*(_kb*6.0-15.0)+10.0);\n';
        var1 += '}';
        var1 += 'float _xo(vec3 _xs, vec3 _xu, float _xp, float _xr) {\n';
        var1 += '	float _xv=1.0-clamp(dot(_xs,_xu),0.0,1.0);\n';
        var1 += '	float _xw=_xv*_xv;\n';
        var1 += '	_xw*=_xw;\n';
        var1 += '	_xw*=_xv;\n';
        var1 += '	return clamp(_xw*(1.0-clamp(_xp,0.0,1.0))+_xp-_xr,0.0,1.0);\n';
        var1 += '}';
        var1 += 'void main(void) {\n';
        var1 += 'vec3 _ip=_wz.xyz-_kt.xyz;\n';
        var1 += 'float _ls=0.0;\n';
        var1 += '_ls=(_ef-_kt.w)/(_ef-_eg);\n';
        var1 += '_ls=clamp(_ls,0.0,1.0);\n';
        var1 += 'vec4 _me=vec4(mix(_ku.rgb,_ed,_ls),_ku.a);\n';
        if (arg0.isEnabled(EffectType.field_426)) {
            if (arg0.isEnabled(EffectType.field_401)) {
                var1 += 'vec4 _xx=_wf(vec4(_xc.pq,_fm.y,_fm.x),_y,_ba,0.0,_z,_bc).rgba;\n';
                var1 += 'vec4 _xz=_wf(vec4(_xc.pq,_fn.y,_fn.x),_y,_ba,0.0,_z,_bc).rgba;\n';
            } else {
                var1 += 'vec4 _xx=_wf(vec4(_xc.pq,_fm.y,_fm.x),_y,_z).rgba;\n';
                var1 += 'vec4 _xz=_wf(vec4(_xc.pq,_fn.y,_fn.x),_y,_z).rgba;\n';
            }
            var1 += 'float _ya=_wz.w;\n';
            var1 += '_xx.a*=_ya;\n';
            var1 += '_xz.a*=_ya;\n';
            var1 += 'vec4 _yb=mix(_me,_xx,clamp(_fm.y,0.0,1.0));\n';
            var1 += 'vec4 _yd=mix(_me,_xz,clamp(_fn.y,0.0,1.0));\n';
        } else {
            var1 += 'vec4 _yb=_me;\n';
            var1 += 'vec4 _yd=_me;\n';
        }
        if (arg0.isEnabled(EffectType.field_401)) {
            var1 += 'float _yf=_wf(vec4(_xc.st,_ge.y,_ge.x),_y,_ba,0.0,_z,_bc).r;\n';
            var1 += 'vec3 _yg=_vt(vec4(_xc.pq,_fm.z,_fm.x),_y,_ba,0.0,_z,_bc,1.0).rgb;\n';
            var1 += 'vec3 _yi=_vt(vec4(_xc.pq,_fn.z,_fn.x),_y,_ba,0.0,_z,_bc,1.0).rgb;\n';
        } else {
            var1 += 'float _yf=_wf(vec4(_xc.st,_ge.y,_ge.x),_y,_z).r;\n';
            var1 += 'vec3 _yg=_vt(vec4(_xc.pq,_fm.z,_fm.x),_y,_z,1.0).rgb;\n';
            var1 += 'vec3 _yi=_vt(vec4(_xc.pq,_fn.z,_fn.x),_y,_z,1.0).rgb;\n';
        }
        var1 += '_yg.rg+=_xe;\n';
        var1 += '_yg.rgb=_yg.rgb*2.0-1.0;\n';
        var1 += '_yg.xyz=_yg.xzy;\n';
        var1 += '_yi.rg+=_xe;\n';
        var1 += '_yi.rgb=_yi.rgb*2.0-1.0;\n';
        var1 += '_yi.xyz=_yi.xzy;\n';
        var1 += 'float _yk=mix(1.0,0.0,smoothstep(0.0,0.5,_gc));\n';
        var1 += 'float _ym=mix(0.0,1.0,smoothstep(0.5,1.0,_gc));\n';
        var1 += 'float _yn=mix(_yk,_ym,step(0.5,_gc));\n';
        var1 += 'float _yp=mix(_yn,_yf*_yn,smoothstep(0.0,0.5,_gc));\n';
        var1 += 'float _yq=mix((1.0-_yf)*_yn,_yn,smoothstep(0.5,1.0,_gc));\n';
        var1 += 'float _yr=mix(_yp,_yq,step(0.5,_gc));\n';
        var1 += '_yg=mix(_yg,_yi,_yr);\n';
        if (arg0.isEnabled(EffectType.field_416) || arg0.isEnabled(EffectType.field_417)) {
            var1 += 'vec3 _xs=normalize(mix(_xb,_yg,_fz));\n';
        } else {
            var1 += 'vec3 _xs=normalize(mix(_xb,_yg,_ga));\n';
        }
        var1 += '_yb=mix(_yb,_yd,_yr);\n';
        if (arg0.isEnabled(EffectType.field_151)) {
            var1 += 'float _kj=length(_ip);\n';
            var1 += 'float _jx=_kh(vec4(_ky.xy+_xs.xz*0.009,_ky.zw),_bp,_bm,_br,_kj);\n';
        } else {
            var1 += 'float _jx=1.0;\n';
        }
        var1 += '_ip=normalize(_ip);\n';
        if (arg0.isEnabled(EffectType.field_416) || arg0.isEnabled(EffectType.field_417)) {
            var1 += 'float _ys=min(_kt.w,64.0)/4.0;\n';
            if (arg0.isEnabled(EffectType.field_416)) {
                var1 += 'vec4 _yt=texture2D(_dz,(gl_FragCoord.xy+(_xs.xz*_ys+vec2(0.0,-6.0)))*_ea);\n';
                var1 += 'vec3 _yu=reflect(vec3(-_ip.x,-_ip.y,_ip.z),vec3(0.0,1.0,0.0));\n';
                var1 += '_yt=_yt*(_gn)+textureCube(_cv,_yu)*(1.0-_gn);\n';
                var1 += '_yt=_yt*_fv+_yb*max(0.0,1.0-(_fv)); _yt.a=0.0;\n';
            } else {
                var1 += 'vec4 _yt=vec4(0.0,0.0,0.0,0.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_417)) {
                var1 += 'vec4 _yw=texture2D(_eb,(gl_FragCoord.xy+(_xs.xz*_ys+vec2(0.0,-6.0)))*_ea);\n';
            } else {
                var1 += 'vec4 _yw=vec4(0.0,0.0,0.0,0.0);\n';
            }
        } else if (arg0.isEnabled(EffectType.field_407)) {
            var1 += 'vec3 _yu=reflect(vec3(-_ip.x,-_ip.y,_ip.z),vec3(0.0,1.0,0.0));\n';
            var1 += 'vec4 _yt=textureCube(_cv,_yu);\n';
            var1 += '_yt=_yt*_fv+_yb*max(0.0,1.0-(_fv)); _yt.a=0.0;\n';
            var1 += 'vec4 _yw=vec4(0.0,0.0,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _yt=vec4(0.0,0.0,0.0,0.0);\n';
            var1 += 'vec4 _yw=vec4(0.0,0.0,0.0,0.0);\n';
        }

        var1 += 'float _yy=max(0.0,sign(_fs))*min(1.0, 1.0-min(_kt.w/_fs,1.0));\n';
        if (arg0.isEnabled(EffectType.field_401)) {
            var1 += 'vec4 _yz=(_fu/255.0)*_wf(vec4(_xc.pq*_fo.w,_fo.y,_fo.x),_y,_ba,0.0,_z,_bc)*_yy;\n';
        } else {
            var1 += 'vec4 _yz=(_fu/255.0)*_wf(vec4(_xc.pq*_fo.w,_fo.y,_fo.x),_y,_z)*_yy;\n';
        }
        var1 += 'float _za=-clamp(_gb,0.0,1.0);\n';
        var1 += 'float _zb=1.0-_xo(_xs,_ip,_xf,_za);\n';
        var1 += '_zb=_xj(0.0,1.0,_zb);\n';
        if (arg0.isEnabled(EffectType.field_397)) {
            var1 += 'vec3 _zd=normalize(_q);\n';
            var1 += 'vec3 _zf=normalize(_zd+_ip);\n';
            var1 += 'float _zh=dot(_zf,_xs);\n';
            var1 += 'float _zj=clamp(_zh*0.5+0.5,0.0,1.0);\n';
            var1 += 'vec3 _zl=_zb*clamp(_zd.y,0.0,1.0)*(pow(_zj,_v)*(_gh*1.8+0.2))*_gj;\n';
            var1 += '_zl+=_zl*25.0*clamp(_gh-0.05,0.0,1.0)*_gj;\n';
            var1 += 'vec3 _zn=(1.0-_yy)*clamp(_yb.a,0.0,1.0)*_zl.rgb;\n';
        } else {
            var1 += 'vec3 _zn=vec3(0.0,0.0,0.0);\n';
        }
        var1 += 'float _zo=950.0;\n';
        var1 += 'float _zq=min(1.0,1.0-min(_kt.w/_zo,1.0));\n';
        var1 += '_zq=pow(clamp(_zq*_zq*_zq*(_zq*(_zq*6.0-15.0)+10.0),0.0,1.0),15.0);';
        var1 += 'vec3 _zs=mix(_yt.rgb,_yb.rgb*0.5,_zb);\n';
        var1 += 'vec3 _zt=mix(_yt.rgb,_yw.rgb,_zb);\n';
        var1 += 'vec4 _il=vec4(mix(_zs,_zt,_zq)*_yb.rgb*_jx,_yb.a);\n';
        if (arg0.isEnabled(EffectType.field_407) && arg0.method_673(EffectType.field_416)) {
            var1 += '_il.a*=(1.0-_zq*0.5);\n';
        }
        var1 += '_il=clamp(_il,0.0,1.0);\n';
        var1 += '_il+=clamp(vec4(_yz.rgb,_yz.a),0.0,1.0);\n';
        var1 += '_il+=step(1.0,_jx)*vec4(_zn,0.0);\n';
        if (arg0.isEnabled(EffectType.field_382)) {
            var1 += '_il.xyz=_sr(_il.xyz, _rh, _ri);\n';
        }
        if (arg0.isEnabled(EffectType.field_405)) {
            var1 += '_il=_zx(_il,_ci,_ck,_cj);\n';
        }
        var1 += 'gl_FragColor=_il;\n';
        var1 += '}';
        return var1;
    }

    // 783 obf: bootstrap.cap._nf
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_396)) {
            if (arg0.isEnabled(EffectType.field_397)) {
                var1.push(ShaderElement.field_237);
                var1.push(ShaderElement.field_240);
                var1.push(ShaderElement.field_337);
                var1.push(ShaderElement.field_338);
            }
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1.push(ShaderElement.field_242);
            var1.push(ShaderElement.field_243);
            if (arg0.isEnabled(EffectType.field_401)) {
                var1.push(ShaderElement.field_244);
                var1.push(ShaderElement.field_245);
            }
        }
        if (arg0.isEnabled(EffectType.field_151)) {
            var1.push(ShaderElement.field_253);
            var1.push(ShaderElement.field_251);
            var1.push(ShaderElement.field_254);
        }
        if (arg0.isEnabled(EffectType.field_405)) {
            var1.push(ShaderElement.field_266);
            var1.push(ShaderElement.field_267);
            var1.push(ShaderElement.field_268);
        }
        var1.push(ShaderElement.field_296);
        var1.push(ShaderElement.field_297);
        var1.push(ShaderElement.field_298);
        if (arg0.isEnabled(EffectType.field_416)) {
            var1.push(ShaderElement.field_293);
            var1.push(ShaderElement.field_294);
        }
        if (arg0.isEnabled(EffectType.field_417)) {
            var1.push(ShaderElement.field_295);
        }
        if (arg0.isEnabled(EffectType.field_407)) {
            var1.push(ShaderElement.field_275);
        }
        var1.push(ShaderElement.field_321);
        var1.push(ShaderElement.field_322);
        var1.push(ShaderElement.field_323);
        var1.push(ShaderElement.field_335);
        var1.push(ShaderElement.field_326);
        var1.push(ShaderElement.field_327);
        var1.push(ShaderElement.field_320);
        var1.push(ShaderElement.field_334);
        var1.push(ShaderElement.field_328);
        if (arg0.isEnabled(EffectType.field_416) || arg0.isEnabled(EffectType.field_417)) {
            var1.push(ShaderElement.field_331);
            var1.push(ShaderElement.field_340);
        } else {
            var1.push(ShaderElement.field_332);
        }
        var1.push(ShaderElement.field_333);
        return var1;
    }
}
