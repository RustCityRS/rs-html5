import type { EffectList } from '../../../../../effects/EffectList';
import { class_75 } from '../../../../../../../unidentified/class_75';
import { class_45 } from '../../../../../../../unidentified/class_45';
import { class_33 } from '../../../../../../../unidentified/class_33';
import { class_13 } from '../../../../../../../unidentified/class_13';
import { class_73 } from '../../../../../../../unidentified/class_73';
import { EffectType } from '../../../../../effects/EffectType';
import { PointLightConstants } from '../../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../../ShaderElement';
import { TextureAtlasLookup } from '../../../shared/TextureAtlasLookup';

// 822 obf: bootstrap.bgu.b
// 822 obf: bootstrap.bgu
export class ModelGeometryFS {
    // 822 obf: bootstrap.bgu.c
    static #field_4473 = '';

    // 822 obf: bootstrap.bgu.a
    static #method_4148(arg0: number): void {
        ModelGeometryFS.#field_4473 += 'vec3 _kf;\n';
        ModelGeometryFS.#field_4473 += 'float _kh;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            ModelGeometryFS.#field_4473 += '_kf=_bq[' + var1 + '].xyz-_ki.xyz;\n';
            ModelGeometryFS.#field_4473 += '_kh=clamp(dot(_ku,normalize(_kf)),0.0,1.0);\n';
            ModelGeometryFS.#field_4473 += '_kh*=1.0-clamp(length(_kf)*_bq[' + var1 + '].w,0.0,1.0);\n';
            ModelGeometryFS.#field_4473 += '_kh*=clamp(_bo-' + var1 + '.0, 0.0, 1.0);\n';
            ModelGeometryFS.#field_4473 += '_ky=_ky+_baq(float(_br[' + var1 + ']))*_kh;\n';
        }
    }

    private constructor() {}

    // 822 obf: bootstrap.bgu._nc
    static method_214(): string {
        {
            return '';
        }
    }

    // 822 obf: bootstrap.bgu._ng
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && (arg0.isEnabled(EffectType.field_122) || arg0.isEnabled(EffectType.field_132))) {
            var1 += 'varying vec4 _ki;\n';
        }
        if (arg0.isEnabled(EffectType.field_140)) {
            var1 += 'varying vec4 _kk;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += 'varying vec4 _kl;\n';
            if (arg0.isEnabled(EffectType.field_125)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_127)) {
            var1 += 'varying vec4 _kn;\n';
        } else if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && (arg0.isEnabled(EffectType.field_120) || arg0.isEnabled(EffectType.field_134))) {
            var1 += 'varying vec3 _kn;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_120) && arg0.isEnabled(EffectType.field_121)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_126)) {
            var1 += 'varying vec4 _ko;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _kq;\n';
        }
        if (arg0.isEnabled(EffectType.field_149)) {
            var1 += class_75.method_221(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_120)) {
            var1 += 'uniform vec3 _k;\n';
            var1 += 'uniform vec3 _m;\n';
            var1 += 'uniform vec3 _n;\n';
            var1 += 'uniform vec3 _p;\n';
            if (arg0.isEnabled(EffectType.field_122)) {
                var1 += 'uniform vec4 _bq[' + PointLightConstants.field_403 + '];\n';
                var1 += 'uniform int _br[' + PointLightConstants.field_403 + '];\n';
                var1 += 'uniform float _bo;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && (arg0.isEnabled(EffectType.field_121) || arg0.isEnabled(EffectType.field_134))) {
            var1 += 'uniform vec3 _eu;\n';
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += 'uniform sampler2D _t;\n';
            var1 += 'uniform vec3 _v;\n';
            if (arg0.isEnabled(EffectType.field_125)) {
                var1 += 'uniform sampler2D _x;\n';
                var1 += 'uniform vec3 _z;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_126)) {
            var1 += 'uniform sampler2D _bk;\n';
            var1 += 'uniform float _bh;\n';
            var1 += 'uniform vec4 _bm;\n';
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_131)) {
            var1 += 'uniform vec4 _cc;\n';
            var1 += 'uniform float _cd;\n';
            var1 += 'uniform float _ce;\n';
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_132)) {
            var1 += 'uniform vec4 _ds;\n';
            var1 += 'uniform float _du;\n';
            var1 += 'uniform float _dv;\n';
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_134)) {
            var1 += 'uniform samplerCube _cp;\n';
        }
        if (arg0.isEnabled(EffectType.field_133)) {
            var1 += 'uniform vec4 _ed;\n';
        }
        if (arg0.isEnabled(EffectType.field_152)) {
            var1 += 'uniform float _eh;\n';
        }
        var1 += class_33.getSource(arg0);
        var1 += class_13.getSource(arg0);
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_126)) {
            var1 += class_73.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_131)) {
            var1 += class_45.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_149)) {
            var1 += class_75.method_223(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_133)) {
            var1 += 'float _ks=_rn(gl_FragCoord.xy,_ed.xy);\n';
            var1 += 'if (_ks<_ed.z && (1.0/gl_FragCoord.w)<_ed.w) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            if (arg0.isEnabled(EffectType.field_125)) {
                var1 += 'vec4 _kt=_vv(_kl,_t,_x,_kq.x,_v,_z);\n';
            } else {
                var1 += 'vec4 _kt=_vv(_kl,_t,_v);\n';
            }
            if (arg0.isEnabled(EffectType.field_140)) {
                var1 += 'vec4 _ib=_kt*_kk;\n';
            } else {
                var1 += 'vec4 _ib=_kt;\n';
            }
        } else if (arg0.isEnabled(EffectType.field_140)) {
            var1 += 'vec4 _ib=_kk;\n';
        } else {
            var1 += 'vec4 _ib=vec4(0.0,0.0,0.0,1.0);\n';
        }

        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127)) {
            if (arg0.isEnabled(EffectType.field_120) || arg0.isEnabled(EffectType.field_134)) {
                var1 += 'vec3 _ku=normalize(_kn.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_120)) {
                var1 += 'float _kw=dot(_ku,_m);\n';
                var1 += 'vec3 _ky=_k+_n*clamp(_kw,0.0,1.0)+_p*clamp(_kw,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.field_121)) {
                    var1 += 'vec3 _kz=reflect(-_m,_ku);\n';
                    var1 += 'float _la=pow(max(dot(_kz,-_eu),0.0),_kq.y)*_ib.a;\n';
                    var1 += 'vec3 _lc=_la*_n;\n';
                    if (arg0.isEnabled(EffectType.field_140)) {
                        var1 += '_ib.a=_kk.a;\n';
                    }
                } else {
                    var1 += 'vec3 _lc=vec3(0.0,0.0,0.0);\n';
                }
                if (arg0.isEnabled(EffectType.field_122)) {
                    if (ModelGeometryFS.#field_4473.length === 0) {
                        ModelGeometryFS.#method_4148(PointLightConstants.field_403);
                    }
                    var1 += ModelGeometryFS.#field_4473;
                }
            } else {
                var1 += 'vec3 _ky=vec3(1.0,1.0,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_126)) {
                var1 += 'float _jo=_jz(_ko,_bk,_bh,_bm,_kq.z);\n';
            } else {
                var1 += 'float _jo=1.0;\n';
            }
            if (arg0.isEnabled(EffectType.field_134)) {
                var1 += 'vec3 _ld=reflect(-_eu,-_ku);\n';
                var1 += '_ld.x=-_ld.x;\n';
                var1 += '_ld.y=-_ld.y;\n';
                var1 += '_ib.rgb=textureCube(_cp,_ld).rgb*_ib.a+_ib.rgb*(1.0-_ib.a);\n';
                if (arg0.isEnabled(EffectType.field_140)) {
                    var1 += '_ib.a=_kk.a;\n';
                }
            }
        }
        if (arg0.isEnabled(EffectType.field_140) && arg0.isEnabled(EffectType.field_154)) {
            var1 += '_ib.a=_kk.a;\n';
        }
        if (arg0.isEnabled(EffectType.field_152)) {
            var1 += 'if (_ib.a<=_eh) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
            var1 += 'else _ib.a=1.0;\n';
        } else if (arg0.isEnabled(EffectType.field_153)) {
            var1 += 'if (_ib.a<=0.0) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_127)) {
            var1 += 'gl_FragColor=_kn*0.5+0.5;\n';
        } else if (arg0.isEnabled(EffectType.field_148)) {
            var1 += '_ib.xyz=vec3(1.0,1.0,1.0);\n';
            var1 += 'gl_FragColor=_ib;\n';
        } else if (arg0.isEnabled(EffectType.field_141)) {
            if (arg0.isEnabled(EffectType.field_142)) {
                var1 += '_ib=vec4(0.0,0.0,0.0,1.0);\n';
            } else {
                var1 += '_ib=_vy(gl_FragCoord.z);\n';
            }
            var1 += 'gl_FragColor=_ib;\n';
        } else {
            if (arg0.isEnabled(EffectType.field_120)) {
                var1 += '_ib=vec4(_ib.rgb*_ky*_jo+step(1.0,_jo)*_lc,_ib.a);\n';
            } else if (arg0.isEnabled(EffectType.field_119)) {
                var1 += '_ib=vec4(_ib.rgb*_ky,_ib.a);\n';
            }

            if (arg0.isEnabled(EffectType.field_149)) {
                var1 += '_ib.xyz=_sj(_ib.xyz, _rb, _rc);\n';
            }
            if (arg0.isEnabled(EffectType.field_131)) {
                var1 += '_ib=_zi(_ib,_cc,_ce,_cd);\n';
            }
            if (arg0.isEnabled(EffectType.field_132)) {
                var1 += 'float _lf=_du-_ki.y;\n';
                var1 += 'float _lh=0.0;\n';
                var1 += 'if (_lf>0.0) {\n';
                var1 += '	_lh=_lf/(_du-_dv);\n';
                var1 += '	_lh=clamp(_lh,0.0,1.0);\n';
                var1 += '	_ib=_ib*(1.0-_lh)+vec4(_ds,1.0)*_lh;\n';
                var1 += '}\n';
            }
            var1 += 'gl_FragColor=_ib;\n';
        }

        var1 += '}\n';
        return var1;
    }

    // 822 obf: bootstrap.bgu._ni
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_120)) {
            var1.push(ShaderElement.field_250);
            var1.push(ShaderElement.field_251);
            var1.push(ShaderElement.field_252);
            var1.push(ShaderElement.field_253);
            if (arg0.isEnabled(EffectType.field_122)) {
                var1.push(ShaderElement.field_270);
                var1.push(ShaderElement.field_271);
                var1.push(ShaderElement.field_269);
            }
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && (arg0.isEnabled(EffectType.field_121) || arg0.isEnabled(EffectType.field_134))) {
            var1.push(ShaderElement.field_327);
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1.push(ShaderElement.field_256);
            var1.push(ShaderElement.field_257);
            if (arg0.isEnabled(EffectType.field_125)) {
                var1.push(ShaderElement.field_258);
                var1.push(ShaderElement.field_259);
            }
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_126)) {
            var1.push(ShaderElement.field_267);
            var1.push(ShaderElement.field_265);
            var1.push(ShaderElement.field_268);
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_131)) {
            var1.push(ShaderElement.field_280);
            var1.push(ShaderElement.field_281);
            var1.push(ShaderElement.field_282);
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_132)) {
            var1.push(ShaderElement.field_310);
            var1.push(ShaderElement.field_311);
            var1.push(ShaderElement.field_312);
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_134)) {
            var1.push(ShaderElement.field_289);
        }
        if (arg0.isEnabled(EffectType.field_133)) {
            var1.push(ShaderElement.field_317);
        }
        if (arg0.isEnabled(EffectType.field_152)) {
            var1.push(ShaderElement.field_319);
        }
        return var1;
    }
}
