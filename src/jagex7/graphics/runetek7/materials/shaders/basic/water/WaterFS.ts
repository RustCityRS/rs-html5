import type { EffectList } from '../../../../effects/EffectList';
import { class_79 } from '../../../../../../unidentified/class_79';
import { class_2 } from '../../../../../../unidentified/class_2';
import { class_114 } from '../../../../../../unidentified/class_114';
import { class_19 } from '../../../../../../unidentified/class_19';
import { class_43 } from '../../../../../../unidentified/class_43';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 831 obf: bootstrap.ej.a
// 831 obf: bootstrap.ej
export class WaterFS {
    private constructor() {}

    // 831 obf: bootstrap.ej._nj
    static method_347(): string {
        {
            return '';
        }
    }

    // 831 obf: bootstrap.ej._nv
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _xh;\n';
        var1 += 'varying vec4 _le;\n';
        var1 += 'varying vec3 _xi;\n';
        if (arg0.isEnabled(EffectType.field_668)) {
            var1 += 'varying vec4 _li;\n';
        }
        var1 += 'varying vec4 _lc;\n';
        var1 += 'varying vec4 _xk;\n';
        if (arg0.isEnabled(EffectType.field_658)) {
            var1 += class_2.method_342(arg0);
        }
        if (arg0.isEnabled(EffectType.field_662)) {
            if (arg0.isEnabled(EffectType.field_663)) {
                var1 += 'uniform vec3 _o;\n';
                var1 += 'uniform float _s;\n';
                var1 += 'uniform float _gq;\n';
                var1 += 'uniform vec3 _gs;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _y;\n';
            if (arg0.isEnabled(EffectType.field_667)) {
                var1 += 'uniform sampler2D _z;\n';
                var1 += 'uniform vec3 _ba;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_668)) {
            var1 += 'uniform sampler2D _bl;\n';
            var1 += 'uniform float _bi;\n';
            var1 += 'uniform vec4 _bm;\n';
        }
        var1 += 'uniform vec4 _fr;\n';
        var1 += 'uniform vec4 _ft;\n';
        var1 += 'uniform vec4 _fv;\n';
        var1 += 'uniform vec4 _gm;\n';
        var1 += 'uniform float _fz;\n';
        var1 += 'uniform float _gc;\n';
        if (arg0.isEnabled(EffectType.field_683) || arg0.isEnabled(EffectType.field_684)) {
            var1 += 'uniform float _gg;\n';
            var1 += 'uniform float _gu;\n';
        } else {
            var1 += 'uniform float _gh;\n';
        }
        var1 += 'uniform float _gj;\n';
        var1 += 'uniform vec4 _gb;\n';
        var1 += 'uniform float _fq;\n';
        var1 += 'uniform float _gk;\n';
        if (arg0.isEnabled(EffectType.field_683)) {
            var1 += 'uniform sampler2D _dy;\n';
            var1 += 'uniform vec2 _dz;\n';
        }
        if (arg0.isEnabled(EffectType.field_684)) {
            var1 += 'uniform sampler2D _ea;\n';
        }
        if (arg0.isEnabled(EffectType.field_672)) {
            var1 += 'uniform vec4 _ch;\n';
            var1 += 'uniform float _ci;\n';
            var1 += 'uniform float _cj;\n';
        }
        var1 += 'uniform vec3 _ec;\n';
        var1 += 'uniform float _ee;\n';
        var1 += 'uniform float _ef;\n';
        if (arg0.isEnabled(EffectType.field_674)) {
            var1 += 'uniform samplerCube _ct;\n';
        }
        var1 += 'const float _xm=-0.1137254901960784;\n';
        var1 += 'const float _xn=0.30;\n';
        var1 += 'const vec3 _xp=vec3(-0.5,0.0,-0.5);\n';
        var1 += 'const vec3 _xq=vec3(2.0,1.0,2.0);\n';
        ('\n');
        var1 += class_114.getSource(arg0);
        var1 += class_19.getSource(arg0);
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_930);
        }
        if (arg0.isEnabled(EffectType.field_668)) {
            var1 += class_79.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_672)) {
            var1 += class_43.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_658)) {
            var1 += class_2.method_344(arg0);
        }
        var1 += 'float _xr(float _xt, float _xv, float _kk) {\n';
        var1 += '	_kk=clamp((_kk-_xt)/(_xv-_xt),0.0,1.0);\n';
        var1 += '	return _kk*_kk*_kk*(_kk*(_kk*6.0-15.0)+10.0);\n';
        var1 += '}';
        var1 += 'float _xx(vec3 _ya, vec3 _yb, float _xy, float _xz) {\n';
        var1 += '	float _yc=1.0-clamp(dot(_ya,_yb),0.0,1.0);\n';
        var1 += '	float _ye=_yc*_yc;\n';
        var1 += '	_ye*=_ye;\n';
        var1 += '	_ye*=_yc;\n';
        var1 += '	return clamp(_ye*(1.0-clamp(_xy,0.0,1.0))+_xy-_xz,0.0,1.0);\n';
        var1 += '}';
        var1 += 'void main(void) {\n';
        var1 += 'vec3 _iy=_xh.xyz-_lc.xyz;\n';
        var1 += 'float _lz=0.0;\n';
        var1 += '_lz=(_ee-_lc.w)/(_ee-_ef);\n';
        var1 += '_lz=clamp(_lz,0.0,1.0);\n';
        var1 += 'vec4 _mj=vec4(mix(_le.rgb,_ec,_lz),_le.a);\n';
        if (arg0.isEnabled(EffectType.field_693)) {
            if (arg0.isEnabled(EffectType.field_667)) {
                var1 += 'vec4 _yg=_wm(vec4(_xk.pq,_fr.y,_fr.x),_w,_z,0.0,_y,_ba).rgba;\n';
                var1 += 'vec4 _yi=_wm(vec4(_xk.pq,_ft.y,_ft.x),_w,_z,0.0,_y,_ba).rgba;\n';
            } else {
                var1 += 'vec4 _yg=_wm(vec4(_xk.pq,_fr.y,_fr.x),_w,_y).rgba;\n';
                var1 += 'vec4 _yi=_wm(vec4(_xk.pq,_ft.y,_ft.x),_w,_y).rgba;\n';
            }
            var1 += 'float _yk=_xh.w;\n';
            var1 += '_yg.a*=_yk;\n';
            var1 += '_yi.a*=_yk;\n';
            var1 += 'vec4 _yl=mix(_mj,_yg,clamp(_fr.y,0.0,1.0));\n';
            var1 += 'vec4 _ym=mix(_mj,_yi,clamp(_ft.y,0.0,1.0));\n';
        } else {
            var1 += 'vec4 _yl=_mj;\n';
            var1 += 'vec4 _ym=_mj;\n';
        }
        if (arg0.isEnabled(EffectType.field_667)) {
            var1 += 'float _yo=_wm(vec4(_xk.st,_gm.y,_gm.x),_w,_z,0.0,_y,_ba).r;\n';
            var1 += 'vec3 _yp=_wd(vec4(_xk.pq,_fr.z,_fr.x),_w,_z,0.0,_y,_ba,1.0).rgb;\n';
            var1 += 'vec3 _yr=_wd(vec4(_xk.pq,_ft.z,_ft.x),_w,_z,0.0,_y,_ba,1.0).rgb;\n';
        } else {
            var1 += 'float _yo=_wm(vec4(_xk.st,_gm.y,_gm.x),_w,_y).r;\n';
            var1 += 'vec3 _yp=_wd(vec4(_xk.pq,_fr.z,_fr.x),_w,_y,1.0).rgb;\n';
            var1 += 'vec3 _yr=_wd(vec4(_xk.pq,_ft.z,_ft.x),_w,_y,1.0).rgb;\n';
        }
        var1 += '_yp.rg+=_xm;\n';
        var1 += '_yp.rgb=_yp.rgb*2.0-1.0;\n';
        var1 += '_yp.xyz=_yp.xzy;\n';
        var1 += '_yr.rg+=_xm;\n';
        var1 += '_yr.rgb=_yr.rgb*2.0-1.0;\n';
        var1 += '_yr.xyz=_yr.xzy;\n';
        var1 += 'float _yt=mix(1.0,0.0,smoothstep(0.0,0.5,_gk));\n';
        var1 += 'float _yv=mix(0.0,1.0,smoothstep(0.5,1.0,_gk));\n';
        var1 += 'float _yx=mix(_yt,_yv,step(0.5,_gk));\n';
        var1 += 'float _yy=mix(_yx,_yo*_yx,smoothstep(0.0,0.5,_gk));\n';
        var1 += 'float _za=mix((1.0-_yo)*_yx,_yx,smoothstep(0.5,1.0,_gk));\n';
        var1 += 'float _zc=mix(_yy,_za,step(0.5,_gk));\n';
        var1 += '_yp=mix(_yp,_yr,_zc);\n';
        if (arg0.isEnabled(EffectType.field_683) || arg0.isEnabled(EffectType.field_684)) {
            var1 += 'vec3 _ya=normalize(mix(_xi,_yp,_gg));\n';
        } else {
            var1 += 'vec3 _ya=normalize(mix(_xi,_yp,_gh));\n';
        }
        var1 += '_yl=mix(_yl,_ym,_zc);\n';
        if (arg0.isEnabled(EffectType.field_668)) {
            var1 += 'float _ks=length(_iy);\n';
            var1 += 'float _kg=_kr(vec4(_li.xy+_ya.xz*0.009,_li.zw),_bl,_bi,_bm,_ks);\n';
        } else {
            var1 += 'float _kg=1.0;\n';
        }
        var1 += '_iy=normalize(_iy);\n';
        if (arg0.isEnabled(EffectType.field_683) || arg0.isEnabled(EffectType.field_684)) {
            var1 += 'float _ze=min(_lc.w,64.0)/4.0;\n';
            if (arg0.isEnabled(EffectType.field_683)) {
                var1 += 'vec4 _zg=texture2D(_dy,(gl_FragCoord.xy+(_ya.xz*_ze+vec2(0.0,-6.0)))*_dz);\n';
                var1 += 'vec3 _zi=reflect(vec3(-_iy.x,-_iy.y,_iy.z),vec3(0.0,1.0,0.0));\n';
                var1 += '_zg=_zg*(_gu)+textureCube(_ct,_zi)*(1.0-_gu);\n';
                var1 += '_zg=_zg*_gc+_yl*max(0.0,1.0-(_gc)); _zg.a=0.0;\n';
            } else {
                var1 += 'vec4 _zg=vec4(0.0,0.0,0.0,0.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_684)) {
                var1 += 'vec4 _zk=texture2D(_ea,(gl_FragCoord.xy+(_ya.xz*_ze+vec2(0.0,-6.0)))*_dz);\n';
            } else {
                var1 += 'vec4 _zk=vec4(0.0,0.0,0.0,0.0);\n';
            }
        } else if (arg0.isEnabled(EffectType.field_674)) {
            var1 += 'vec3 _zi=reflect(vec3(-_iy.x,-_iy.y,_iy.z),vec3(0.0,1.0,0.0));\n';
            var1 += 'vec4 _zg=textureCube(_ct,_zi);\n';
            var1 += '_zg=_zg*_gc+_yl*max(0.0,1.0-(_gc)); _zg.a=0.0;\n';
            var1 += 'vec4 _zk=vec4(0.0,0.0,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _zg=vec4(0.0,0.0,0.0,0.0);\n';
            var1 += 'vec4 _zk=vec4(0.0,0.0,0.0,0.0);\n';
        }

        var1 += 'float _zl=max(0.0,sign(_fz))*min(1.0, 1.0-min(_lc.w/_fz,1.0));\n';
        if (arg0.isEnabled(EffectType.field_667)) {
            var1 += 'vec4 _zm=(_gb/255.0)*_wm(vec4(_xk.pq*_fv.w,_fv.y,_fv.x),_w,_z,0.0,_y,_ba)*_zl;\n';
        } else {
            var1 += 'vec4 _zm=(_gb/255.0)*_wm(vec4(_xk.pq*_fv.w,_fv.y,_fv.x),_w,_y)*_zl;\n';
        }
        var1 += 'float _zn=-clamp(_gj,0.0,1.0);\n';
        var1 += 'float _zp=1.0-_xx(_ya,_iy,_xn,_zn);\n';
        var1 += '_zp=_xr(0.0,1.0,_zp);\n';
        if (arg0.isEnabled(EffectType.field_663)) {
            var1 += 'vec3 _zr=normalize(_o);\n';
            var1 += 'vec3 _zs=normalize(_zr+_iy);\n';
            var1 += 'float _zt=dot(_zs,_ya);\n';
            var1 += 'float _zu=clamp(_zt*0.5+0.5,0.0,1.0);\n';
            var1 += 'vec3 _zw=_zp*clamp(_zr.y,0.0,1.0)*(pow(_zu,_s)*(_gq*1.8+0.2))*_gs;\n';
            var1 += '_zw+=_zw*25.0*clamp(_gq-0.05,0.0,1.0)*_gs;\n';
            var1 += 'vec3 _zy=(1.0-_zl)*clamp(_yl.a,0.0,1.0)*_zw.rgb;\n';
        } else {
            var1 += 'vec3 _zy=vec3(0.0,0.0,0.0);\n';
        }
        var1 += 'float _baa=950.0;\n';
        var1 += 'float _bab=min(1.0,1.0-min(_lc.w/_baa,1.0));\n';
        var1 += '_bab=pow(clamp(_bab*_bab*_bab*(_bab*(_bab*6.0-15.0)+10.0),0.0,1.0),15.0);';
        var1 += 'vec3 _bad=mix(_zg.rgb,_yl.rgb*0.5,_zp);\n';
        var1 += 'vec3 _baf=mix(_zg.rgb,_zk.rgb,_zp);\n';
        var1 += 'vec4 _iv=vec4(mix(_bad,_baf,_bab)*_yl.rgb*_kg,_yl.a);\n';
        if (arg0.isEnabled(EffectType.field_674) && arg0.method_386(EffectType.field_683)) {
            var1 += '_iv.a*=(1.0-_bab*0.5);\n';
        }
        var1 += '_iv=clamp(_iv,0.0,1.0);\n';
        var1 += '_iv+=clamp(vec4(_zm.rgb,_zm.a),0.0,1.0);\n';
        var1 += '_iv+=step(1.0,_kg)*vec4(_zy,0.0);\n';
        if (arg0.isEnabled(EffectType.field_658)) {
            var1 += '_iv.xyz=_tc(_iv.xyz, _rp, _rr);\n';
        }
        if (arg0.isEnabled(EffectType.field_672)) {
            var1 += '_iv=_bai(_iv,_ch,_cj,_ci);\n';
        }
        var1 += 'gl_FragColor=_iv;\n';
        var1 += '}';
        return var1;
    }

    // 831 obf: bootstrap.ej._oa
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_662)) {
            if (arg0.isEnabled(EffectType.field_663)) {
                var1.push(ShaderElement.field_716);
                var1.push(ShaderElement.field_719);
                var1.push(ShaderElement.field_816);
                var1.push(ShaderElement.field_817);
            }
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1.push(ShaderElement.field_721);
            var1.push(ShaderElement.field_722);
            if (arg0.isEnabled(EffectType.field_667)) {
                var1.push(ShaderElement.field_723);
                var1.push(ShaderElement.field_724);
            }
        }
        if (arg0.isEnabled(EffectType.field_668)) {
            var1.push(ShaderElement.field_732);
            var1.push(ShaderElement.field_730);
            var1.push(ShaderElement.field_733);
        }
        if (arg0.isEnabled(EffectType.field_672)) {
            var1.push(ShaderElement.field_745);
            var1.push(ShaderElement.field_746);
            var1.push(ShaderElement.field_747);
        }
        var1.push(ShaderElement.field_775);
        var1.push(ShaderElement.field_776);
        var1.push(ShaderElement.field_777);
        if (arg0.isEnabled(EffectType.field_683)) {
            var1.push(ShaderElement.field_772);
            var1.push(ShaderElement.field_773);
        }
        if (arg0.isEnabled(EffectType.field_684)) {
            var1.push(ShaderElement.field_774);
        }
        if (arg0.isEnabled(EffectType.field_674)) {
            var1.push(ShaderElement.field_754);
        }
        var1.push(ShaderElement.field_800);
        var1.push(ShaderElement.field_801);
        var1.push(ShaderElement.field_802);
        var1.push(ShaderElement.field_814);
        var1.push(ShaderElement.field_805);
        var1.push(ShaderElement.field_806);
        var1.push(ShaderElement.field_799);
        var1.push(ShaderElement.field_813);
        var1.push(ShaderElement.field_807);
        if (arg0.isEnabled(EffectType.field_683) || arg0.isEnabled(EffectType.field_684)) {
            var1.push(ShaderElement.field_810);
            var1.push(ShaderElement.field_819);
        } else {
            var1.push(ShaderElement.field_811);
        }
        var1.push(ShaderElement.field_812);
        return var1;
    }
}
