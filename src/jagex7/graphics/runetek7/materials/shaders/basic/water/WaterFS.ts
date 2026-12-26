import type { EffectList } from '../../../../effects/EffectList';
import { class_134 } from '../../../../../../unidentified/class_134';
import { class_110 } from '../../../../../../unidentified/class_110';
import { class_148 } from '../../../../../../unidentified/class_148';
import { class_41 } from '../../../../../../unidentified/class_41';
import { class_94 } from '../../../../../../unidentified/class_94';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 780 obf: bootstrap.bki.a
// 780 obf: bootstrap.bki
export class WaterFS {
    private constructor() {}

    // 780 obf: bootstrap.bki._mp
    static method_135(): string {
        {
            return '';
        }
    }

    // 780 obf: bootstrap.bki._mq
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _wm;\n';
        var1 += 'varying vec4 _kl;\n';
        var1 += 'varying vec3 _wo;\n';
        if (arg0.isEnabled(EffectType.field_290)) {
            var1 += 'varying vec4 _kq;\n';
        }
        var1 += 'varying vec4 _kj;\n';
        var1 += 'varying vec4 _wq;\n';
        if (arg0.isEnabled(EffectType.field_313)) {
            var1 += class_148.method_161(arg0);
        }
        if (arg0.isEnabled(EffectType.field_284)) {
            if (arg0.isEnabled(EffectType.field_285)) {
                var1 += 'uniform vec3 _p;\n';
                var1 += 'uniform float _u;\n';
                var1 += 'uniform float _gd;\n';
                var1 += 'uniform vec3 _gf;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _x;\n';
            if (arg0.isEnabled(EffectType.field_289)) {
                var1 += 'uniform sampler2D _y;\n';
                var1 += 'uniform vec3 _z;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_290)) {
            var1 += 'uniform sampler2D _bk;\n';
            var1 += 'uniform float _bh;\n';
            var1 += 'uniform vec4 _bm;\n';
        }
        var1 += 'uniform vec4 _fi;\n';
        var1 += 'uniform vec4 _fj;\n';
        var1 += 'uniform vec4 _fl;\n';
        var1 += 'uniform vec4 _ga;\n';
        var1 += 'uniform float _fo;\n';
        var1 += 'uniform float _fs;\n';
        if (arg0.isEnabled(EffectType.field_307) || arg0.isEnabled(EffectType.field_308)) {
            var1 += 'uniform float _fv;\n';
            var1 += 'uniform float _gh;\n';
        } else {
            var1 += 'uniform float _fw;\n';
        }
        var1 += 'uniform float _fx;\n';
        var1 += 'uniform vec4 _fq;\n';
        var1 += 'uniform float _fh;\n';
        var1 += 'uniform float _fz;\n';
        if (arg0.isEnabled(EffectType.field_307)) {
            var1 += 'uniform sampler2D _ds;\n';
            var1 += 'uniform vec2 _dt;\n';
        }
        if (arg0.isEnabled(EffectType.field_308)) {
            var1 += 'uniform sampler2D _du;\n';
        }
        if (arg0.isEnabled(EffectType.field_295)) {
            var1 += 'uniform vec4 _cd;\n';
            var1 += 'uniform float _cf;\n';
            var1 += 'uniform float _cg;\n';
        }
        var1 += 'uniform vec3 _dv;\n';
        var1 += 'uniform float _dx;\n';
        var1 += 'uniform float _dz;\n';
        if (arg0.isEnabled(EffectType.field_298)) {
            var1 += 'uniform samplerCube _cr;\n';
        }
        var1 += 'const float _ws=-0.1137254901960784;\n';
        var1 += 'const float _wt=0.30;\n';
        var1 += 'const vec3 _wu=vec3(-0.5,0.0,-0.5);\n';
        var1 += 'const vec3 _ww=vec3(2.0,1.0,2.0);\n';
        ('\n');
        var1 += class_110.getSource(arg0);
        var1 += class_94.getSource(arg0);
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_322);
        }
        if (arg0.isEnabled(EffectType.field_290)) {
            var1 += class_134.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_295)) {
            var1 += class_41.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_313)) {
            var1 += class_148.method_163(arg0);
        }
        var1 += 'float _wx(float _wz, float _xa, float _jt) {\n';
        var1 += '	_jt=clamp((_jt-_wz)/(_xa-_wz),0.0,1.0);\n';
        var1 += '	return _jt*_jt*_jt*(_jt*(_jt*6.0-15.0)+10.0);\n';
        var1 += '}';
        var1 += 'float _xb(vec3 _xf, vec3 _xg, float _xc, float _xe) {\n';
        var1 += '	float _xi=1.0-clamp(dot(_xf,_xg),0.0,1.0);\n';
        var1 += '	float _xj=_xi*_xi;\n';
        var1 += '	_xj*=_xj;\n';
        var1 += '	_xj*=_xi;\n';
        var1 += '	return clamp(_xj*(1.0-clamp(_xc,0.0,1.0))+_xc-_xe,0.0,1.0);\n';
        var1 += '}';
        var1 += 'void main(void) {\n';
        var1 += 'vec3 _ig=_wm.xyz-_kj.xyz;\n';
        var1 += 'float _lj=0.0;\n';
        var1 += '_lj=(_dx-_kj.w)/(_dx-_dz);\n';
        var1 += '_lj=clamp(_lj,0.0,1.0);\n';
        var1 += 'vec4 _lr=vec4(mix(_kl.rgb,_dv,_lj),_kl.a);\n';
        if (arg0.isEnabled(EffectType.field_318)) {
            if (arg0.isEnabled(EffectType.field_289)) {
                var1 += 'vec4 _xk=_vr(vec4(_wq.pq,_fi.y,_fi.x),_w,_y,0.0,_x,_z).rgba;\n';
                var1 += 'vec4 _xl=_vr(vec4(_wq.pq,_fj.y,_fj.x),_w,_y,0.0,_x,_z).rgba;\n';
            } else {
                var1 += 'vec4 _xk=_vr(vec4(_wq.pq,_fi.y,_fi.x),_w,_x).rgba;\n';
                var1 += 'vec4 _xl=_vr(vec4(_wq.pq,_fj.y,_fj.x),_w,_x).rgba;\n';
            }
            var1 += 'float _xm=_wm.w;\n';
            var1 += '_xk.a*=_xm;\n';
            var1 += '_xl.a*=_xm;\n';
            var1 += 'vec4 _xn=mix(_lr,_xk,clamp(_fi.y,0.0,1.0));\n';
            var1 += 'vec4 _xo=mix(_lr,_xl,clamp(_fj.y,0.0,1.0));\n';
        } else {
            var1 += 'vec4 _xn=_lr;\n';
            var1 += 'vec4 _xo=_lr;\n';
        }
        if (arg0.isEnabled(EffectType.field_289)) {
            var1 += 'float _xq=_vr(vec4(_wq.st,_ga.y,_ga.x),_w,_y,0.0,_x,_z).r;\n';
            var1 += 'vec3 _xr=_ve(vec4(_wq.pq,_fi.z,_fi.x),_w,_y,0.0,_x,_z,1.0).rgb;\n';
            var1 += 'vec3 _xs=_ve(vec4(_wq.pq,_fj.z,_fj.x),_w,_y,0.0,_x,_z,1.0).rgb;\n';
        } else {
            var1 += 'float _xq=_vr(vec4(_wq.st,_ga.y,_ga.x),_w,_x).r;\n';
            var1 += 'vec3 _xr=_ve(vec4(_wq.pq,_fi.z,_fi.x),_w,_x,1.0).rgb;\n';
            var1 += 'vec3 _xs=_ve(vec4(_wq.pq,_fj.z,_fj.x),_w,_x,1.0).rgb;\n';
        }
        var1 += '_xr.rg+=_ws;\n';
        var1 += '_xr.rgb=_xr.rgb*2.0-1.0;\n';
        var1 += '_xr.xyz=_xr.xzy;\n';
        var1 += '_xs.rg+=_ws;\n';
        var1 += '_xs.rgb=_xs.rgb*2.0-1.0;\n';
        var1 += '_xs.xyz=_xs.xzy;\n';
        var1 += 'float _xt=mix(1.0,0.0,smoothstep(0.0,0.5,_fz));\n';
        var1 += 'float _xv=mix(0.0,1.0,smoothstep(0.5,1.0,_fz));\n';
        var1 += 'float _xx=mix(_xt,_xv,step(0.5,_fz));\n';
        var1 += 'float _xz=mix(_xx,_xq*_xx,smoothstep(0.0,0.5,_fz));\n';
        var1 += 'float _ya=mix((1.0-_xq)*_xx,_xx,smoothstep(0.5,1.0,_fz));\n';
        var1 += 'float _yc=mix(_xz,_ya,step(0.5,_fz));\n';
        var1 += '_xr=mix(_xr,_xs,_yc);\n';
        if (arg0.isEnabled(EffectType.field_307) || arg0.isEnabled(EffectType.field_308)) {
            var1 += 'vec3 _xf=normalize(mix(_wo,_xr,_fv));\n';
        } else {
            var1 += 'vec3 _xf=normalize(mix(_wo,_xr,_fw));\n';
        }
        var1 += '_xn=mix(_xn,_xo,_yc);\n';
        if (arg0.isEnabled(EffectType.field_290)) {
            var1 += 'float _kb=length(_ig);\n';
            var1 += 'float _jq=_jz(vec4(_kq.xy+_xf.xz*0.009,_kq.zw),_bk,_bh,_bm,_kb);\n';
        } else {
            var1 += 'float _jq=1.0;\n';
        }
        var1 += '_ig=normalize(_ig);\n';
        if (arg0.isEnabled(EffectType.field_307) || arg0.isEnabled(EffectType.field_308)) {
            var1 += 'float _yd=min(_kj.w,64.0)/4.0;\n';
            if (arg0.isEnabled(EffectType.field_307)) {
                var1 += 'vec4 _ye=texture2D(_ds,(gl_FragCoord.xy+(_xf.xz*_yd+vec2(0.0,-6.0)))*_dt);\n';
                var1 += 'vec3 _yf=reflect(vec3(-_ig.x,-_ig.y,_ig.z),vec3(0.0,1.0,0.0));\n';
                var1 += '_ye=_ye*(_gh)+textureCube(_cr,_yf)*(1.0-_gh);\n';
                var1 += '_ye=_ye*_fs+_xn*max(0.0,1.0-(_fs)); _ye.a=0.0;\n';
            } else {
                var1 += 'vec4 _ye=vec4(0.0,0.0,0.0,0.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_308)) {
                var1 += 'vec4 _yh=texture2D(_du,(gl_FragCoord.xy+(_xf.xz*_yd+vec2(0.0,-6.0)))*_dt);\n';
            } else {
                var1 += 'vec4 _yh=vec4(0.0,0.0,0.0,0.0);\n';
            }
        } else if (arg0.isEnabled(EffectType.field_298)) {
            var1 += 'vec3 _yf=reflect(vec3(-_ig.x,-_ig.y,_ig.z),vec3(0.0,1.0,0.0));\n';
            var1 += 'vec4 _ye=textureCube(_cr,_yf);\n';
            var1 += '_ye=_ye*_fs+_xn*max(0.0,1.0-(_fs)); _ye.a=0.0;\n';
            var1 += 'vec4 _yh=vec4(0.0,0.0,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _ye=vec4(0.0,0.0,0.0,0.0);\n';
            var1 += 'vec4 _yh=vec4(0.0,0.0,0.0,0.0);\n';
        }

        var1 += 'float _yj=max(0.0,sign(_fo))*min(1.0, 1.0-min(_kj.w/_fo,1.0));\n';
        if (arg0.isEnabled(EffectType.field_289)) {
            var1 += 'vec4 _yk=(_fq/255.0)*_vr(vec4(_wq.pq*_fl.w,_fl.y,_fl.x),_w,_y,0.0,_x,_z)*_yj;\n';
        } else {
            var1 += 'vec4 _yk=(_fq/255.0)*_vr(vec4(_wq.pq*_fl.w,_fl.y,_fl.x),_w,_x)*_yj;\n';
        }
        var1 += 'float _ym=-clamp(_fx,0.0,1.0);\n';
        var1 += 'float _yo=1.0-_xb(_xf,_ig,_wt,_ym);\n';
        var1 += '_yo=_wx(0.0,1.0,_yo);\n';
        if (arg0.isEnabled(EffectType.field_285)) {
            var1 += 'vec3 _yq=normalize(_p);\n';
            var1 += 'vec3 _ys=normalize(_yq+_ig);\n';
            var1 += 'float _yu=dot(_ys,_xf);\n';
            var1 += 'float _yw=clamp(_yu*0.5+0.5,0.0,1.0);\n';
            var1 += 'vec3 _yx=_yo*clamp(_yq.y,0.0,1.0)*(pow(_yw,_u)*(_gd*1.8+0.2))*_gf;\n';
            var1 += '_yx+=_yx*25.0*clamp(_gd-0.05,0.0,1.0)*_gf;\n';
            var1 += 'vec3 _yy=(1.0-_yj)*clamp(_xn.a,0.0,1.0)*_yx.rgb;\n';
        } else {
            var1 += 'vec3 _yy=vec3(0.0,0.0,0.0);\n';
        }
        var1 += 'float _za=950.0;\n';
        var1 += 'float _zc=min(1.0,1.0-min(_kj.w/_za,1.0));\n';
        var1 += '_zc=pow(clamp(_zc*_zc*_zc*(_zc*(_zc*6.0-15.0)+10.0),0.0,1.0),15.0);';
        var1 += 'vec3 _zd=mix(_ye.rgb,_xn.rgb*0.5,_yo);\n';
        var1 += 'vec3 _ze=mix(_ye.rgb,_yh.rgb,_yo);\n';
        var1 += 'vec4 _id=vec4(mix(_zd,_ze,_zc)*_xn.rgb*_jq,_xn.a);\n';
        if (arg0.isEnabled(EffectType.field_298) && arg0.method_164(EffectType.field_307)) {
            var1 += '_id.a*=(1.0-_zc*0.5);\n';
        }
        var1 += '_id=clamp(_id,0.0,1.0);\n';
        var1 += '_id+=clamp(vec4(_yk.rgb,_yk.a),0.0,1.0);\n';
        var1 += '_id+=step(1.0,_jq)*vec4(_yy,0.0);\n';
        if (arg0.isEnabled(EffectType.field_313)) {
            var1 += '_id.xyz=_se(_id.xyz, _qx, _qy);\n';
        }
        if (arg0.isEnabled(EffectType.field_295)) {
            var1 += '_id=_zi(_id,_cd,_cg,_cf);\n';
        }
        var1 += 'gl_FragColor=_id;\n';
        var1 += '}';
        return var1;
    }

    // 780 obf: bootstrap.bki._mu
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_284)) {
            if (arg0.isEnabled(EffectType.field_285)) {
                var1.push(ShaderElement.field_71);
                var1.push(ShaderElement.field_74);
                var1.push(ShaderElement.field_171);
                var1.push(ShaderElement.field_172);
            }
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1.push(ShaderElement.field_76);
            var1.push(ShaderElement.field_77);
            if (arg0.isEnabled(EffectType.field_289)) {
                var1.push(ShaderElement.field_78);
                var1.push(ShaderElement.field_79);
            }
        }
        if (arg0.isEnabled(EffectType.field_290)) {
            var1.push(ShaderElement.field_87);
            var1.push(ShaderElement.field_85);
            var1.push(ShaderElement.field_88);
        }
        if (arg0.isEnabled(EffectType.field_295)) {
            var1.push(ShaderElement.field_100);
            var1.push(ShaderElement.field_101);
            var1.push(ShaderElement.field_102);
        }
        var1.push(ShaderElement.field_130);
        var1.push(ShaderElement.field_131);
        var1.push(ShaderElement.field_132);
        if (arg0.isEnabled(EffectType.field_307)) {
            var1.push(ShaderElement.field_127);
            var1.push(ShaderElement.field_128);
        }
        if (arg0.isEnabled(EffectType.field_308)) {
            var1.push(ShaderElement.field_129);
        }
        if (arg0.isEnabled(EffectType.field_298)) {
            var1.push(ShaderElement.field_109);
        }
        var1.push(ShaderElement.field_155);
        var1.push(ShaderElement.field_156);
        var1.push(ShaderElement.field_157);
        var1.push(ShaderElement.field_169);
        var1.push(ShaderElement.field_160);
        var1.push(ShaderElement.field_161);
        var1.push(ShaderElement.field_154);
        var1.push(ShaderElement.field_168);
        var1.push(ShaderElement.field_162);
        if (arg0.isEnabled(EffectType.field_307) || arg0.isEnabled(EffectType.field_308)) {
            var1.push(ShaderElement.field_165);
            var1.push(ShaderElement.field_174);
        } else {
            var1.push(ShaderElement.field_166);
        }
        var1.push(ShaderElement.field_167);
        return var1;
    }
}
