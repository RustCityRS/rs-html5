import type { EffectList } from '../../../../effects/EffectList';
import { class_183 } from '../../../../../../unidentified/class_183';
import { class_178 } from '../../../../../../unidentified/class_178';
import { class_109 } from '../../../../../../unidentified/class_109';
import { class_90 } from '../../../../../../unidentified/class_90';
import { class_15 } from '../../../../../../unidentified/class_15';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 789 obf: bootstrap.zt.a
// 789 obf: bootstrap.zt
export class WaterFS {
    private constructor() {}

    // 789 obf: bootstrap.zt._mz
    static method_461(): string {
        {
            return '';
        }
    }

    // 789 obf: bootstrap.zt._nf
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _xe;\n';
        var1 += 'varying vec4 _ks;\n';
        var1 += 'varying vec3 _xg;\n';
        if (arg0.isEnabled(EffectType.field_251)) {
            var1 += 'varying vec4 _kx;\n';
        }
        var1 += 'varying vec4 _kr;\n';
        var1 += 'varying vec4 _xh;\n';
        if (arg0.isEnabled(EffectType.field_553)) {
            var1 += class_183.method_463(arg0);
        }
        if (arg0.isEnabled(EffectType.field_593)) {
            if (arg0.isEnabled(EffectType.field_594)) {
                var1 += 'uniform vec3 _p;\n';
                var1 += 'uniform float _t;\n';
                var1 += 'uniform float _gl;\n';
                var1 += 'uniform vec3 _gm;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _x;\n';
            if (arg0.isEnabled(EffectType.field_598)) {
                var1 += 'uniform sampler2D _z;\n';
                var1 += 'uniform vec3 _ba;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_251)) {
            var1 += 'uniform sampler2D _bn;\n';
            var1 += 'uniform float _bl;\n';
            var1 += 'uniform vec4 _bp;\n';
        }
        var1 += 'uniform vec4 _fr;\n';
        var1 += 'uniform vec4 _ft;\n';
        var1 += 'uniform vec4 _fu;\n';
        var1 += 'uniform vec4 _gi;\n';
        var1 += 'uniform float _fx;\n';
        var1 += 'uniform float _ga;\n';
        if (arg0.isEnabled(EffectType.field_613) || arg0.isEnabled(EffectType.field_614)) {
            var1 += 'uniform float _gd;\n';
            var1 += 'uniform float _go;\n';
        } else {
            var1 += 'uniform float _ge;\n';
        }
        var1 += 'uniform float _gf;\n';
        var1 += 'uniform vec4 _fy;\n';
        var1 += 'uniform float _fq;\n';
        var1 += 'uniform float _gg;\n';
        if (arg0.isEnabled(EffectType.field_613)) {
            var1 += 'uniform sampler2D _dy;\n';
            var1 += 'uniform vec2 _ea;\n';
        }
        if (arg0.isEnabled(EffectType.field_614)) {
            var1 += 'uniform sampler2D _ec;\n';
        }
        if (arg0.isEnabled(EffectType.field_602)) {
            var1 += 'uniform vec4 _ch;\n';
            var1 += 'uniform float _cj;\n';
            var1 += 'uniform float _cl;\n';
        }
        var1 += 'uniform vec3 _ee;\n';
        var1 += 'uniform float _eg;\n';
        var1 += 'uniform float _eh;\n';
        if (arg0.isEnabled(EffectType.field_604)) {
            var1 += 'uniform samplerCube _cv;\n';
        }
        var1 += 'const float _xi=-0.1137254901960784;\n';
        var1 += 'const float _xk=0.30;\n';
        var1 += 'const vec3 _xm=vec3(-0.5,0.0,-0.5);\n';
        var1 += 'const vec3 _xn=vec3(2.0,1.0,2.0);\n';
        ('\n');
        var1 += class_109.getSource(arg0);
        var1 += class_178.getSource(arg0);
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_185);
        }
        if (arg0.isEnabled(EffectType.field_251)) {
            var1 += class_90.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_602)) {
            var1 += class_15.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_553)) {
            var1 += class_183.method_465(arg0);
        }
        var1 += 'float _xp(float _xr, float _xs, float _jx) {\n';
        var1 += '	_jx=clamp((_jx-_xr)/(_xs-_xr),0.0,1.0);\n';
        var1 += '	return _jx*_jx*_jx*(_jx*(_jx*6.0-15.0)+10.0);\n';
        var1 += '}';
        var1 += 'float _xt(vec3 _xy, vec3 _xz, float _xv, float _xw) {\n';
        var1 += '	float _ya=1.0-clamp(dot(_xy,_xz),0.0,1.0);\n';
        var1 += '	float _yb=_ya*_ya;\n';
        var1 += '	_yb*=_yb;\n';
        var1 += '	_yb*=_ya;\n';
        var1 += '	return clamp(_yb*(1.0-clamp(_xv,0.0,1.0))+_xv-_xw,0.0,1.0);\n';
        var1 += '}';
        var1 += 'void main(void) {\n';
        var1 += 'vec3 _im=_xe.xyz-_kr.xyz;\n';
        var1 += 'float _lo=0.0;\n';
        var1 += '_lo=(_eg-_kr.w)/(_eg-_eh);\n';
        var1 += '_lo=clamp(_lo,0.0,1.0);\n';
        var1 += 'vec4 _lx=vec4(mix(_ks.rgb,_ee,_lo),_ks.a);\n';
        if (arg0.isEnabled(EffectType.field_623)) {
            if (arg0.isEnabled(EffectType.field_598)) {
                var1 += 'vec4 _yc=_wl(vec4(_xh.pq,_fr.y,_fr.x),_w,_z,0.0,_x,_ba).rgba;\n';
                var1 += 'vec4 _ye=_wl(vec4(_xh.pq,_ft.y,_ft.x),_w,_z,0.0,_x,_ba).rgba;\n';
            } else {
                var1 += 'vec4 _yc=_wl(vec4(_xh.pq,_fr.y,_fr.x),_w,_x).rgba;\n';
                var1 += 'vec4 _ye=_wl(vec4(_xh.pq,_ft.y,_ft.x),_w,_x).rgba;\n';
            }
            var1 += 'float _yf=_xe.w;\n';
            var1 += '_yc.a*=_yf;\n';
            var1 += '_ye.a*=_yf;\n';
            var1 += 'vec4 _yg=mix(_lx,_yc,clamp(_fr.y,0.0,1.0));\n';
            var1 += 'vec4 _yh=mix(_lx,_ye,clamp(_ft.y,0.0,1.0));\n';
        } else {
            var1 += 'vec4 _yg=_lx;\n';
            var1 += 'vec4 _yh=_lx;\n';
        }
        if (arg0.isEnabled(EffectType.field_598)) {
            var1 += 'float _yi=_wl(vec4(_xh.st,_gi.y,_gi.x),_w,_z,0.0,_x,_ba).r;\n';
            var1 += 'vec3 _yj=_vw(vec4(_xh.pq,_fr.z,_fr.x),_w,_z,0.0,_x,_ba,1.0).rgb;\n';
            var1 += 'vec3 _yk=_vw(vec4(_xh.pq,_ft.z,_ft.x),_w,_z,0.0,_x,_ba,1.0).rgb;\n';
        } else {
            var1 += 'float _yi=_wl(vec4(_xh.st,_gi.y,_gi.x),_w,_x).r;\n';
            var1 += 'vec3 _yj=_vw(vec4(_xh.pq,_fr.z,_fr.x),_w,_x,1.0).rgb;\n';
            var1 += 'vec3 _yk=_vw(vec4(_xh.pq,_ft.z,_ft.x),_w,_x,1.0).rgb;\n';
        }
        var1 += '_yj.rg+=_xi;\n';
        var1 += '_yj.rgb=_yj.rgb*2.0-1.0;\n';
        var1 += '_yj.xyz=_yj.xzy;\n';
        var1 += '_yk.rg+=_xi;\n';
        var1 += '_yk.rgb=_yk.rgb*2.0-1.0;\n';
        var1 += '_yk.xyz=_yk.xzy;\n';
        var1 += 'float _yl=mix(1.0,0.0,smoothstep(0.0,0.5,_gg));\n';
        var1 += 'float _yn=mix(0.0,1.0,smoothstep(0.5,1.0,_gg));\n';
        var1 += 'float _yo=mix(_yl,_yn,step(0.5,_gg));\n';
        var1 += 'float _yq=mix(_yo,_yi*_yo,smoothstep(0.0,0.5,_gg));\n';
        var1 += 'float _ys=mix((1.0-_yi)*_yo,_yo,smoothstep(0.5,1.0,_gg));\n';
        var1 += 'float _yt=mix(_yq,_ys,step(0.5,_gg));\n';
        var1 += '_yj=mix(_yj,_yk,_yt);\n';
        if (arg0.isEnabled(EffectType.field_613) || arg0.isEnabled(EffectType.field_614)) {
            var1 += 'vec3 _xy=normalize(mix(_xg,_yj,_gd));\n';
        } else {
            var1 += 'vec3 _xy=normalize(mix(_xg,_yj,_ge));\n';
        }
        var1 += '_yg=mix(_yg,_yh,_yt);\n';
        if (arg0.isEnabled(EffectType.field_251)) {
            var1 += 'float _kh=length(_im);\n';
            var1 += 'float _jv=_kf(vec4(_kx.xy+_xy.xz*0.009,_kx.zw),_bn,_bl,_bp,_kh);\n';
        } else {
            var1 += 'float _jv=1.0;\n';
        }
        var1 += '_im=normalize(_im);\n';
        if (arg0.isEnabled(EffectType.field_613) || arg0.isEnabled(EffectType.field_614)) {
            var1 += 'float _yu=min(_kr.w,64.0)/4.0;\n';
            if (arg0.isEnabled(EffectType.field_613)) {
                var1 += 'vec4 _yv=texture2D(_dy,(gl_FragCoord.xy+(_xy.xz*_yu+vec2(0.0,-6.0)))*_ea);\n';
                var1 += 'vec3 _yw=reflect(vec3(-_im.x,-_im.y,_im.z),vec3(0.0,1.0,0.0));\n';
                var1 += '_yv=_yv*(_go)+textureCube(_cv,_yw)*(1.0-_go);\n';
                var1 += '_yv=_yv*_ga+_yg*max(0.0,1.0-(_ga)); _yv.a=0.0;\n';
            } else {
                var1 += 'vec4 _yv=vec4(0.0,0.0,0.0,0.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_614)) {
                var1 += 'vec4 _yx=texture2D(_ec,(gl_FragCoord.xy+(_xy.xz*_yu+vec2(0.0,-6.0)))*_ea);\n';
            } else {
                var1 += 'vec4 _yx=vec4(0.0,0.0,0.0,0.0);\n';
            }
        } else if (arg0.isEnabled(EffectType.field_604)) {
            var1 += 'vec3 _yw=reflect(vec3(-_im.x,-_im.y,_im.z),vec3(0.0,1.0,0.0));\n';
            var1 += 'vec4 _yv=textureCube(_cv,_yw);\n';
            var1 += '_yv=_yv*_ga+_yg*max(0.0,1.0-(_ga)); _yv.a=0.0;\n';
            var1 += 'vec4 _yx=vec4(0.0,0.0,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _yv=vec4(0.0,0.0,0.0,0.0);\n';
            var1 += 'vec4 _yx=vec4(0.0,0.0,0.0,0.0);\n';
        }

        var1 += 'float _yz=max(0.0,sign(_fx))*min(1.0, 1.0-min(_kr.w/_fx,1.0));\n';
        if (arg0.isEnabled(EffectType.field_598)) {
            var1 += 'vec4 _za=(_fy/255.0)*_wl(vec4(_xh.pq*_fu.w,_fu.y,_fu.x),_w,_z,0.0,_x,_ba)*_yz;\n';
        } else {
            var1 += 'vec4 _za=(_fy/255.0)*_wl(vec4(_xh.pq*_fu.w,_fu.y,_fu.x),_w,_x)*_yz;\n';
        }
        var1 += 'float _zb=-clamp(_gf,0.0,1.0);\n';
        var1 += 'float _zc=1.0-_xt(_xy,_im,_xk,_zb);\n';
        var1 += '_zc=_xp(0.0,1.0,_zc);\n';
        if (arg0.isEnabled(EffectType.field_594)) {
            var1 += 'vec3 _zd=normalize(_p);\n';
            var1 += 'vec3 _zf=normalize(_zd+_im);\n';
            var1 += 'float _zh=dot(_zf,_xy);\n';
            var1 += 'float _zj=clamp(_zh*0.5+0.5,0.0,1.0);\n';
            var1 += 'vec3 _zk=_zc*clamp(_zd.y,0.0,1.0)*(pow(_zj,_t)*(_gl*1.8+0.2))*_gm;\n';
            var1 += '_zk+=_zk*25.0*clamp(_gl-0.05,0.0,1.0)*_gm;\n';
            var1 += 'vec3 _zm=(1.0-_yz)*clamp(_yg.a,0.0,1.0)*_zk.rgb;\n';
        } else {
            var1 += 'vec3 _zm=vec3(0.0,0.0,0.0);\n';
        }
        var1 += 'float _zn=950.0;\n';
        var1 += 'float _zo=min(1.0,1.0-min(_kr.w/_zn,1.0));\n';
        var1 += '_zo=pow(clamp(_zo*_zo*_zo*(_zo*(_zo*6.0-15.0)+10.0),0.0,1.0),15.0);';
        var1 += 'vec3 _zp=mix(_yv.rgb,_yg.rgb*0.5,_zc);\n';
        var1 += 'vec3 _zr=mix(_yv.rgb,_yx.rgb,_zc);\n';
        var1 += 'vec4 _ij=vec4(mix(_zp,_zr,_zo)*_yg.rgb*_jv,_yg.a);\n';
        if (arg0.isEnabled(EffectType.field_604) && arg0.method_450(EffectType.field_613)) {
            var1 += '_ij.a*=(1.0-_zo*0.5);\n';
        }
        var1 += '_ij=clamp(_ij,0.0,1.0);\n';
        var1 += '_ij+=clamp(vec4(_za.rgb,_za.a),0.0,1.0);\n';
        var1 += '_ij+=step(1.0,_jv)*vec4(_zm,0.0);\n';
        if (arg0.isEnabled(EffectType.field_553)) {
            var1 += '_ij.xyz=_sv(_ij.xyz, _rl, _rn);\n';
        }
        if (arg0.isEnabled(EffectType.field_602)) {
            var1 += '_ij=_zw(_ij,_ch,_cl,_cj);\n';
        }
        var1 += 'gl_FragColor=_ij;\n';
        var1 += '}';
        return var1;
    }

    // 789 obf: bootstrap.zt._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_593)) {
            if (arg0.isEnabled(EffectType.field_594)) {
                var1.push(ShaderElement.field_348);
                var1.push(ShaderElement.field_351);
                var1.push(ShaderElement.field_448);
                var1.push(ShaderElement.field_449);
            }
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1.push(ShaderElement.field_353);
            var1.push(ShaderElement.field_354);
            if (arg0.isEnabled(EffectType.field_598)) {
                var1.push(ShaderElement.field_355);
                var1.push(ShaderElement.field_356);
            }
        }
        if (arg0.isEnabled(EffectType.field_251)) {
            var1.push(ShaderElement.field_364);
            var1.push(ShaderElement.field_362);
            var1.push(ShaderElement.field_365);
        }
        if (arg0.isEnabled(EffectType.field_602)) {
            var1.push(ShaderElement.field_377);
            var1.push(ShaderElement.field_378);
            var1.push(ShaderElement.field_379);
        }
        var1.push(ShaderElement.field_407);
        var1.push(ShaderElement.field_408);
        var1.push(ShaderElement.field_409);
        if (arg0.isEnabled(EffectType.field_613)) {
            var1.push(ShaderElement.field_404);
            var1.push(ShaderElement.field_405);
        }
        if (arg0.isEnabled(EffectType.field_614)) {
            var1.push(ShaderElement.field_406);
        }
        if (arg0.isEnabled(EffectType.field_604)) {
            var1.push(ShaderElement.field_386);
        }
        var1.push(ShaderElement.field_432);
        var1.push(ShaderElement.field_433);
        var1.push(ShaderElement.field_434);
        var1.push(ShaderElement.field_446);
        var1.push(ShaderElement.field_437);
        var1.push(ShaderElement.field_438);
        var1.push(ShaderElement.field_431);
        var1.push(ShaderElement.field_445);
        var1.push(ShaderElement.field_439);
        if (arg0.isEnabled(EffectType.field_613) || arg0.isEnabled(EffectType.field_614)) {
            var1.push(ShaderElement.field_442);
            var1.push(ShaderElement.field_451);
        } else {
            var1.push(ShaderElement.field_443);
        }
        var1.push(ShaderElement.field_444);
        return var1;
    }
}
