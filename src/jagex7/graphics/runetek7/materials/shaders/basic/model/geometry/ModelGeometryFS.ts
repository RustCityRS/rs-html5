import type { EffectList } from '../../../../../effects/EffectList';
import { class_183 } from '../../../../../../../unidentified/class_183';
import { class_178 } from '../../../../../../../unidentified/class_178';
import { class_109 } from '../../../../../../../unidentified/class_109';
import { class_90 } from '../../../../../../../unidentified/class_90';
import { class_15 } from '../../../../../../../unidentified/class_15';
import { EffectType } from '../../../../../effects/EffectType';
import { PointLightConstants } from '../../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../../ShaderElement';
import { TextureAtlasLookup } from '../../../shared/TextureAtlasLookup';

// 789 obf: bootstrap.hu.b
// 789 obf: bootstrap.hu
export class ModelGeometryFS {
    // 789 obf: bootstrap.hu.c
    static #field_4500 = '';

    // 789 obf: bootstrap.hu.a
    static #method_4142(arg0: number): void {
        ModelGeometryFS.#field_4500 += 'vec3 _kn;\n';
        ModelGeometryFS.#field_4500 += 'float _kp;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            ModelGeometryFS.#field_4500 += '_kn=_br[' + var1 + '].xyz-_kr.xyz;\n';
            ModelGeometryFS.#field_4500 += '_kp=clamp(dot(_lc,normalize(_kn)),0.0,1.0);\n';
            ModelGeometryFS.#field_4500 += '_kp*=1.0-clamp(length(_kn)*_br[' + var1 + '].w,0.0,1.0);\n';
            ModelGeometryFS.#field_4500 += '_kp*=clamp(_bq-' + var1 + '.0, 0.0, 1.0);\n';
            ModelGeometryFS.#field_4500 += '_lf=_lf+_bbh(float(_bt[' + var1 + ']))*_kp;\n';
        }
    }

    private constructor() {}

    // 789 obf: bootstrap.hu._mz
    static method_461(): string {
        {
            return '';
        }
    }

    // 789 obf: bootstrap.hu._nf
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && (arg0.isEnabled(EffectType.field_595) || arg0.isEnabled(EffectType.field_603))) {
            var1 += 'varying vec4 _kr;\n';
        }
        if (arg0.isEnabled(EffectType.field_610)) {
            var1 += 'varying vec4 _ks;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += 'varying vec4 _ku;\n';
            if (arg0.isEnabled(EffectType.field_598)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_541)) {
            var1 += 'varying vec4 _kw;\n';
        } else if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && (arg0.isEnabled(EffectType.field_593) || arg0.isEnabled(EffectType.field_604))) {
            var1 += 'varying vec3 _kw;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_593) && arg0.isEnabled(EffectType.field_594)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_251)) {
            var1 += 'varying vec4 _kx;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _ky;\n';
        }
        if (arg0.isEnabled(EffectType.field_553)) {
            var1 += class_183.method_463(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_593)) {
            var1 += 'uniform vec3 _o;\n';
            var1 += 'uniform vec3 _p;\n';
            var1 += 'uniform vec3 _q;\n';
            var1 += 'uniform vec3 _s;\n';
            if (arg0.isEnabled(EffectType.field_595)) {
                var1 += 'uniform vec4 _br[' + PointLightConstants.field_631 + '];\n';
                var1 += 'uniform int _bt[' + PointLightConstants.field_631 + '];\n';
                var1 += 'uniform float _bq;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && (arg0.isEnabled(EffectType.field_594) || arg0.isEnabled(EffectType.field_604))) {
            var1 += 'uniform vec3 _fe;\n';
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _x;\n';
            if (arg0.isEnabled(EffectType.field_598)) {
                var1 += 'uniform sampler2D _z;\n';
                var1 += 'uniform vec3 _ba;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_251)) {
            var1 += 'uniform sampler2D _bn;\n';
            var1 += 'uniform float _bl;\n';
            var1 += 'uniform vec4 _bp;\n';
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_602)) {
            var1 += 'uniform vec4 _ch;\n';
            var1 += 'uniform float _cj;\n';
            var1 += 'uniform float _cl;\n';
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_603)) {
            var1 += 'uniform vec4 _ee;\n';
            var1 += 'uniform float _eg;\n';
            var1 += 'uniform float _eh;\n';
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_604)) {
            var1 += 'uniform samplerCube _cv;\n';
        }
        if (arg0.isEnabled(EffectType.field_549)) {
            var1 += 'uniform vec4 _eo;\n';
        }
        if (arg0.isEnabled(EffectType.field_620)) {
            var1 += 'uniform float _er;\n';
        }
        var1 += class_109.getSource(arg0);
        var1 += class_178.getSource(arg0);
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_251)) {
            var1 += class_90.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_602)) {
            var1 += class_15.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_553)) {
            var1 += class_183.method_465(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_549)) {
            var1 += 'float _kz=_rw(gl_FragCoord.xy,_eo.xy);\n';
            var1 += 'if (_kz<_eo.z && (1.0/gl_FragCoord.w)<_eo.w) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            if (arg0.isEnabled(EffectType.field_598)) {
                var1 += 'vec4 _lb=_wl(_ku,_w,_z,_ky.x,_x,_ba);\n';
            } else {
                var1 += 'vec4 _lb=_wl(_ku,_w,_x);\n';
            }
            if (arg0.isEnabled(EffectType.field_610)) {
                var1 += 'vec4 _ij=_lb*_ks;\n';
            } else {
                var1 += 'vec4 _ij=_lb;\n';
            }
        } else if (arg0.isEnabled(EffectType.field_610)) {
            var1 += 'vec4 _ij=_ks;\n';
        } else {
            var1 += 'vec4 _ij=vec4(0.0,0.0,0.0,1.0);\n';
        }

        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541)) {
            if (arg0.isEnabled(EffectType.field_593) || arg0.isEnabled(EffectType.field_604)) {
                var1 += 'vec3 _lc=normalize(_kw.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_593)) {
                var1 += 'float _le=dot(_lc,_p);\n';
                var1 += 'vec3 _lf=_o+_q*clamp(_le,0.0,1.0)+_s*clamp(_le,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.field_594)) {
                    var1 += 'vec3 _lh=reflect(-_p,_lc);\n';
                    var1 += 'float _li=pow(max(dot(_lh,-_fe),0.0),_ky.y)*_ij.a;\n';
                    var1 += 'vec3 _lk=_li*_q;\n';
                    if (arg0.isEnabled(EffectType.field_610)) {
                        var1 += '_ij.a=_ks.a;\n';
                    }
                } else {
                    var1 += 'vec3 _lk=vec3(0.0,0.0,0.0);\n';
                }
                if (arg0.isEnabled(EffectType.field_595)) {
                    if (ModelGeometryFS.#field_4500.length === 0) {
                        ModelGeometryFS.#method_4142(PointLightConstants.field_631);
                    }
                    var1 += ModelGeometryFS.#field_4500;
                }
            } else {
                var1 += 'vec3 _lf=vec3(1.0,1.0,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_251)) {
                var1 += 'float _jv=_kf(_kx,_bn,_bl,_bp,_ky.z);\n';
            } else {
                var1 += 'float _jv=1.0;\n';
            }
            if (arg0.isEnabled(EffectType.field_604)) {
                var1 += 'vec3 _lm=reflect(-_fe,-_lc);\n';
                var1 += '_lm.x=-_lm.x;\n';
                var1 += '_lm.y=-_lm.y;\n';
                var1 += '_ij.rgb=textureCube(_cv,_lm).rgb*_ij.a+_ij.rgb*(1.0-_ij.a);\n';
                if (arg0.isEnabled(EffectType.field_610)) {
                    var1 += '_ij.a=_ks.a;\n';
                }
            }
        }
        if (arg0.isEnabled(EffectType.field_610) && arg0.isEnabled(EffectType.field_622)) {
            var1 += '_ij.a=_ks.a;\n';
        }
        if (arg0.isEnabled(EffectType.field_620)) {
            var1 += 'if (_ij.a<=_er) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
            var1 += 'else _ij.a=1.0;\n';
        } else if (arg0.isEnabled(EffectType.field_621)) {
            var1 += 'if (_ij.a<=0.0) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_541)) {
            var1 += 'gl_FragColor=_kw*0.5+0.5;\n';
        } else if (arg0.isEnabled(EffectType.field_552)) {
            var1 += '_ij.xyz=vec3(1.0,1.0,1.0);\n';
            var1 += 'gl_FragColor=_ij;\n';
        } else if (arg0.isEnabled(EffectType.field_611)) {
            if (arg0.isEnabled(EffectType.field_612)) {
                var1 += '_ij=vec4(0.0,0.0,0.0,1.0);\n';
            } else {
                var1 += '_ij=_wo(gl_FragCoord.z);\n';
            }
            var1 += 'gl_FragColor=_ij;\n';
        } else {
            if (arg0.isEnabled(EffectType.field_593)) {
                var1 += '_ij=vec4(_ij.rgb*_lf*_jv+step(1.0,_jv)*_lk,_ij.a);\n';
            } else if (arg0.isEnabled(EffectType.field_592)) {
                var1 += '_ij=vec4(_ij.rgb*_lf,_ij.a);\n';
            }

            if (arg0.isEnabled(EffectType.field_553)) {
                var1 += '_ij.xyz=_sv(_ij.xyz, _rl, _rn);\n';
            }
            if (arg0.isEnabled(EffectType.field_602)) {
                var1 += '_ij=_zw(_ij,_ch,_cl,_cj);\n';
            }
            if (arg0.isEnabled(EffectType.field_603)) {
                var1 += 'float _ln=_eg-_kr.y;\n';
                var1 += 'float _lo=0.0;\n';
                var1 += 'if (_ln>0.0) {\n';
                var1 += '	_lo=_ln/(_eg-_eh);\n';
                var1 += '	_lo=clamp(_lo,0.0,1.0);\n';
                var1 += '	_ij=_ij*(1.0-_lo)+vec4(_ee,1.0)*_lo;\n';
                var1 += '}\n';
            }
            var1 += 'gl_FragColor=_ij;\n';
        }

        var1 += '}\n';
        return var1;
    }

    // 789 obf: bootstrap.hu._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_593)) {
            var1.push(ShaderElement.field_347);
            var1.push(ShaderElement.field_348);
            var1.push(ShaderElement.field_349);
            var1.push(ShaderElement.field_350);
            if (arg0.isEnabled(EffectType.field_595)) {
                var1.push(ShaderElement.field_367);
                var1.push(ShaderElement.field_368);
                var1.push(ShaderElement.field_366);
            }
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && (arg0.isEnabled(EffectType.field_594) || arg0.isEnabled(EffectType.field_604))) {
            var1.push(ShaderElement.field_424);
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1.push(ShaderElement.field_353);
            var1.push(ShaderElement.field_354);
            if (arg0.isEnabled(EffectType.field_598)) {
                var1.push(ShaderElement.field_355);
                var1.push(ShaderElement.field_356);
            }
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_251)) {
            var1.push(ShaderElement.field_364);
            var1.push(ShaderElement.field_362);
            var1.push(ShaderElement.field_365);
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_602)) {
            var1.push(ShaderElement.field_377);
            var1.push(ShaderElement.field_378);
            var1.push(ShaderElement.field_379);
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_603)) {
            var1.push(ShaderElement.field_407);
            var1.push(ShaderElement.field_408);
            var1.push(ShaderElement.field_409);
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_604)) {
            var1.push(ShaderElement.field_386);
        }
        if (arg0.isEnabled(EffectType.field_549)) {
            var1.push(ShaderElement.field_414);
        }
        if (arg0.isEnabled(EffectType.field_620)) {
            var1.push(ShaderElement.field_416);
        }
        return var1;
    }
}
