import type { EffectList } from '../../../../../effects/EffectList';
import { class_134 } from '../../../../../../../unidentified/class_134';
import { class_110 } from '../../../../../../../unidentified/class_110';
import { class_148 } from '../../../../../../../unidentified/class_148';
import { class_41 } from '../../../../../../../unidentified/class_41';
import { class_94 } from '../../../../../../../unidentified/class_94';
import { EffectType } from '../../../../../effects/EffectType';
import { PointLightConstants } from '../../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../../ShaderElement';
import { TextureAtlasLookup } from '../../../shared/TextureAtlasLookup';

// 780 obf: bootstrap.blf.b
// 780 obf: bootstrap.blf
export class ModelGeometryFS {
    // 780 obf: bootstrap.blf.c
    static #field_4559 = '';

    // 780 obf: bootstrap.blf.a
    static #method_4161(arg0: number): void {
        ModelGeometryFS.#field_4559 += 'vec3 _kg;\n';
        ModelGeometryFS.#field_4559 += 'float _kh;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            ModelGeometryFS.#field_4559 += '_kg=_bo[' + var1 + '].xyz-_kj.xyz;\n';
            ModelGeometryFS.#field_4559 += '_kh=clamp(dot(_kv,normalize(_kg)),0.0,1.0);\n';
            ModelGeometryFS.#field_4559 += '_kh*=1.0-clamp(length(_kg)*_bo[' + var1 + '].w,0.0,1.0);\n';
            ModelGeometryFS.#field_4559 += '_kh*=clamp(_bn-' + var1 + '.0, 0.0, 1.0);\n';
            ModelGeometryFS.#field_4559 += '_kz=_kz+_bap(float(_bq[' + var1 + ']))*_kh;\n';
        }
    }

    private constructor() {}

    // 780 obf: bootstrap.blf._mp
    static method_135(): string {
        {
            return '';
        }
    }

    // 780 obf: bootstrap.blf._mq
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && (arg0.isEnabled(EffectType.field_286) || arg0.isEnabled(EffectType.field_296))) {
            var1 += 'varying vec4 _kj;\n';
        }
        if (arg0.isEnabled(EffectType.field_304)) {
            var1 += 'varying vec4 _kl;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'varying vec4 _kn;\n';
            if (arg0.isEnabled(EffectType.field_289)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_291)) {
            var1 += 'varying vec4 _kp;\n';
        } else if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && (arg0.isEnabled(EffectType.field_284) || arg0.isEnabled(EffectType.field_298))) {
            var1 += 'varying vec3 _kp;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_284) && arg0.isEnabled(EffectType.field_285)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_290)) {
            var1 += 'varying vec4 _kq;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _kr;\n';
        }
        if (arg0.isEnabled(EffectType.field_313)) {
            var1 += class_148.method_161(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_284)) {
            var1 += 'uniform vec3 _n;\n';
            var1 += 'uniform vec3 _p;\n';
            var1 += 'uniform vec3 _q;\n';
            var1 += 'uniform vec3 _s;\n';
            if (arg0.isEnabled(EffectType.field_286)) {
                var1 += 'uniform vec4 _bo[' + PointLightConstants.field_545 + '];\n';
                var1 += 'uniform int _bq[' + PointLightConstants.field_545 + '];\n';
                var1 += 'uniform float _bn;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && (arg0.isEnabled(EffectType.field_285) || arg0.isEnabled(EffectType.field_298))) {
            var1 += 'uniform vec3 _ev;\n';
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _x;\n';
            if (arg0.isEnabled(EffectType.field_289)) {
                var1 += 'uniform sampler2D _y;\n';
                var1 += 'uniform vec3 _z;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_290)) {
            var1 += 'uniform sampler2D _bk;\n';
            var1 += 'uniform float _bh;\n';
            var1 += 'uniform vec4 _bm;\n';
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_295)) {
            var1 += 'uniform vec4 _cd;\n';
            var1 += 'uniform float _cf;\n';
            var1 += 'uniform float _cg;\n';
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_296)) {
            var1 += 'uniform vec4 _dv;\n';
            var1 += 'uniform float _dx;\n';
            var1 += 'uniform float _dz;\n';
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_298)) {
            var1 += 'uniform samplerCube _cr;\n';
        }
        if (arg0.isEnabled(EffectType.field_297)) {
            var1 += 'uniform vec4 _ef;\n';
        }
        if (arg0.isEnabled(EffectType.field_316)) {
            var1 += 'uniform float _ej;\n';
        }
        var1 += class_110.getSource(arg0);
        var1 += class_94.getSource(arg0);
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_290)) {
            var1 += class_134.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_295)) {
            var1 += class_41.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_313)) {
            var1 += class_148.method_163(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_297)) {
            var1 += 'float _kt=_rg(gl_FragCoord.xy,_ef.xy);\n';
            var1 += 'if (_kt<_ef.z && (1.0/gl_FragCoord.w)<_ef.w) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            if (arg0.isEnabled(EffectType.field_289)) {
                var1 += 'vec4 _ku=_vr(_kn,_w,_y,_kr.x,_x,_z);\n';
            } else {
                var1 += 'vec4 _ku=_vr(_kn,_w,_x);\n';
            }
            if (arg0.isEnabled(EffectType.field_304)) {
                var1 += 'vec4 _id=_ku*_kl;\n';
            } else {
                var1 += 'vec4 _id=_ku;\n';
            }
        } else if (arg0.isEnabled(EffectType.field_304)) {
            var1 += 'vec4 _id=_kl;\n';
        } else {
            var1 += 'vec4 _id=vec4(0.0,0.0,0.0,1.0);\n';
        }

        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291)) {
            if (arg0.isEnabled(EffectType.field_284) || arg0.isEnabled(EffectType.field_298)) {
                var1 += 'vec3 _kv=normalize(_kp.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_284)) {
                var1 += 'float _kx=dot(_kv,_p);\n';
                var1 += 'vec3 _kz=_n+_q*clamp(_kx,0.0,1.0)+_s*clamp(_kx,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.field_285)) {
                    var1 += 'vec3 _lb=reflect(-_p,_kv);\n';
                    var1 += 'float _lc=pow(max(dot(_lb,-_ev),0.0),_kr.y)*_id.a;\n';
                    var1 += 'vec3 _ld=_lc*_q;\n';
                    if (arg0.isEnabled(EffectType.field_304)) {
                        var1 += '_id.a=_kl.a;\n';
                    }
                } else {
                    var1 += 'vec3 _ld=vec3(0.0,0.0,0.0);\n';
                }
                if (arg0.isEnabled(EffectType.field_286)) {
                    if (ModelGeometryFS.#field_4559.length === 0) {
                        ModelGeometryFS.#method_4161(PointLightConstants.field_545);
                    }
                    var1 += ModelGeometryFS.#field_4559;
                }
            } else {
                var1 += 'vec3 _kz=vec3(1.0,1.0,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_290)) {
                var1 += 'float _jq=_jz(_kq,_bk,_bh,_bm,_kr.z);\n';
            } else {
                var1 += 'float _jq=1.0;\n';
            }
            if (arg0.isEnabled(EffectType.field_298)) {
                var1 += 'vec3 _lf=reflect(-_ev,-_kv);\n';
                var1 += '_lf.x=-_lf.x;\n';
                var1 += '_lf.y=-_lf.y;\n';
                var1 += '_id.rgb=textureCube(_cr,_lf).rgb*_id.a+_id.rgb*(1.0-_id.a);\n';
                if (arg0.isEnabled(EffectType.field_304)) {
                    var1 += '_id.a=_kl.a;\n';
                }
            }
        }
        if (arg0.isEnabled(EffectType.field_304) && arg0.isEnabled(EffectType.field_317)) {
            var1 += '_id.a=_kl.a;\n';
        }
        if (arg0.isEnabled(EffectType.field_316)) {
            var1 += 'if (_id.a<=_ej) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        } else {
            var1 += 'if (_id.a<=0.0) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.field_291)) {
            var1 += 'gl_FragColor=_kp*0.5+0.5;\n';
        } else if (arg0.isEnabled(EffectType.field_312)) {
            var1 += '_id.xyz=vec3(1.0,1.0,1.0);\n';
            var1 += 'gl_FragColor=_id;\n';
        } else if (arg0.isEnabled(EffectType.field_305)) {
            if (arg0.isEnabled(EffectType.field_306)) {
                var1 += '_id=vec4(0.0,0.0,0.0,1.0);\n';
            } else {
                var1 += '_id=_vv(gl_FragCoord.z);\n';
            }
            var1 += 'gl_FragColor=_id;\n';
        } else {
            if (arg0.isEnabled(EffectType.field_284)) {
                var1 += '_id=vec4(_id.rgb*_kz*_jq+step(1.0,_jq)*_ld,_id.a);\n';
            } else if (arg0.isEnabled(EffectType.field_283)) {
                var1 += '_id=vec4(_id.rgb*_kz,_id.a);\n';
            }

            if (arg0.isEnabled(EffectType.field_313)) {
                var1 += '_id.xyz=_se(_id.xyz, _qx, _qy);\n';
            }
            if (arg0.isEnabled(EffectType.field_295)) {
                var1 += '_id=_zi(_id,_cd,_cg,_cf);\n';
            }
            if (arg0.isEnabled(EffectType.field_296)) {
                var1 += 'float _lh=_dx-_kj.y;\n';
                var1 += 'float _lj=0.0;\n';
                var1 += 'if (_lh>0.0) {\n';
                var1 += '	_lj=_lh/(_dx-_dz);\n';
                var1 += '	_lj=clamp(_lj,0.0,1.0);\n';
                var1 += '	_id=_id*(1.0-_lj)+vec4(_dv,1.0)*_lj;\n';
                var1 += '}\n';
            }
            var1 += 'gl_FragColor=_id;\n';
        }

        var1 += '}\n';
        return var1;
    }

    // 780 obf: bootstrap.blf._mu
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_284)) {
            var1.push(ShaderElement.field_70);
            var1.push(ShaderElement.field_71);
            var1.push(ShaderElement.field_72);
            var1.push(ShaderElement.field_73);
            if (arg0.isEnabled(EffectType.field_286)) {
                var1.push(ShaderElement.field_90);
                var1.push(ShaderElement.field_91);
                var1.push(ShaderElement.field_89);
            }
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && (arg0.isEnabled(EffectType.field_285) || arg0.isEnabled(EffectType.field_298))) {
            var1.push(ShaderElement.field_147);
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1.push(ShaderElement.field_76);
            var1.push(ShaderElement.field_77);
            if (arg0.isEnabled(EffectType.field_289)) {
                var1.push(ShaderElement.field_78);
                var1.push(ShaderElement.field_79);
            }
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_290)) {
            var1.push(ShaderElement.field_87);
            var1.push(ShaderElement.field_85);
            var1.push(ShaderElement.field_88);
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_295)) {
            var1.push(ShaderElement.field_100);
            var1.push(ShaderElement.field_101);
            var1.push(ShaderElement.field_102);
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_296)) {
            var1.push(ShaderElement.field_130);
            var1.push(ShaderElement.field_131);
            var1.push(ShaderElement.field_132);
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_298)) {
            var1.push(ShaderElement.field_109);
        }
        if (arg0.isEnabled(EffectType.field_297)) {
            var1.push(ShaderElement.field_137);
        }
        if (arg0.isEnabled(EffectType.field_316)) {
            var1.push(ShaderElement.field_139);
        }
        return var1;
    }
}
