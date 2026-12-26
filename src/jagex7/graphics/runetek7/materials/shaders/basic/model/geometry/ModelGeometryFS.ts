import type { EffectList } from '../../../../../effects/EffectList';
import { class_41 } from '../../../../../../../unidentified/class_41';
import { class_7 } from '../../../../../../../unidentified/class_7';
import { class_19 } from '../../../../../../../unidentified/class_19';
import { class_25 } from '../../../../../../../unidentified/class_25';
import { class_115 } from '../../../../../../../unidentified/class_115';
import { EffectType } from '../../../../../effects/EffectType';
import { PointLightConstants } from '../../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../../ShaderElement';
import { TextureAtlasLookup } from '../../../shared/TextureAtlasLookup';

// 855 obf: bootstrap.bnn.b
// 855 obf: bootstrap.bnn
export class ModelGeometryFS {
    // 855 obf: bootstrap.bnn.c
    static #field_4520 = '';

    // 855 obf: bootstrap.bnn.a
    static #method_4207(arg0: number): void {
        ModelGeometryFS.#field_4520 += 'vec3 _kv;\n';
        ModelGeometryFS.#field_4520 += 'float _kw;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            ModelGeometryFS.#field_4520 += '_kv=_bq[' + var1 + '].xyz-_ky.xyz;\n';
            ModelGeometryFS.#field_4520 += '_kw=clamp(dot(_lh,normalize(_kv)),0.0,1.0);\n';
            ModelGeometryFS.#field_4520 += '_kw*=1.0-clamp(length(_kv)*_bq[' + var1 + '].w,0.0,1.0);\n';
            ModelGeometryFS.#field_4520 += '_kw*=clamp(_bo-' + var1 + '.0, 0.0, 1.0);\n';
            ModelGeometryFS.#field_4520 += '_lk=_lk+_bbd(float(_bs[' + var1 + ']))*_kw;\n';
        }
    }

    private constructor() {}

    // 855 obf: bootstrap.bnn._ni
    static method_357(): string {
        {
            return '';
        }
    }

    // 855 obf: bootstrap.bnn._nk
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && (arg0.isEnabled(EffectType.field_624) || arg0.isEnabled(EffectType.field_633))) {
            var1 += 'varying vec4 _ky;\n';
        }
        if (arg0.isEnabled(EffectType.field_641)) {
            var1 += 'varying vec4 _kz;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += 'varying vec4 _la;\n';
            if (arg0.isEnabled(EffectType.field_627)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_628)) {
            var1 += 'varying vec4 _lc;\n';
        } else if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && (arg0.isEnabled(EffectType.field_622) || arg0.isEnabled(EffectType.field_635))) {
            var1 += 'varying vec3 _lc;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_622) && arg0.isEnabled(EffectType.field_623)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_103)) {
            var1 += 'varying vec4 _ld;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _le;\n';
        }
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 += class_7.method_365(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_622)) {
            var1 += 'uniform vec3 _m;\n';
            var1 += 'uniform vec3 _n;\n';
            var1 += 'uniform vec3 _o;\n';
            var1 += 'uniform vec3 _q;\n';
            if (arg0.isEnabled(EffectType.field_624)) {
                var1 += 'uniform vec4 _bq[' + PointLightConstants.field_658 + '];\n';
                var1 += 'uniform int _bs[' + PointLightConstants.field_658 + '];\n';
                var1 += 'uniform float _bo;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && (arg0.isEnabled(EffectType.field_623) || arg0.isEnabled(EffectType.field_635))) {
            var1 += 'uniform vec3 _ff;\n';
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += 'uniform sampler2D _u;\n';
            var1 += 'uniform vec3 _v;\n';
            if (arg0.isEnabled(EffectType.field_627)) {
                var1 += 'uniform sampler2D _w;\n';
                var1 += 'uniform vec3 _x;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_103)) {
            var1 += 'uniform sampler2D _bl;\n';
            var1 += 'uniform float _bh;\n';
            var1 += 'uniform vec4 _bm;\n';
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_632)) {
            var1 += 'uniform vec4 _ch;\n';
            var1 += 'uniform float _ci;\n';
            var1 += 'uniform float _ck;\n';
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_633)) {
            var1 += 'uniform vec4 _ee;\n';
            var1 += 'uniform float _eg;\n';
            var1 += 'uniform float _eh;\n';
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_635)) {
            var1 += 'uniform samplerCube _cw;\n';
        }
        if (arg0.isEnabled(EffectType.field_634)) {
            var1 += 'uniform vec4 _eq;\n';
        }
        if (arg0.isEnabled(EffectType.field_653)) {
            var1 += 'uniform float _es;\n';
        }
        var1 += class_115.getSource(arg0);
        var1 += class_41.getSource(arg0);
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_103)) {
            var1 += class_25.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_632)) {
            var1 += class_19.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 += class_7.method_367(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_634)) {
            var1 += 'float _lf=_rq(gl_FragCoord.xy,_eq.xy);\n';
            var1 += 'if (_lf<_eq.z && (1.0/gl_FragCoord.w)<_eq.w) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            if (arg0.isEnabled(EffectType.field_627)) {
                var1 += 'vec4 _lg=_wk(_la,_u,_w,_le.x,_v,_x);\n';
            } else {
                var1 += 'vec4 _lg=_wk(_la,_u,_v);\n';
            }
            if (arg0.isEnabled(EffectType.field_641)) {
                var1 += 'vec4 _ip=_lg*_kz;\n';
            } else {
                var1 += 'vec4 _ip=_lg;\n';
            }
        } else if (arg0.isEnabled(EffectType.field_641)) {
            var1 += 'vec4 _ip=_kz;\n';
        } else {
            var1 += 'vec4 _ip=vec4(0.0,0.0,0.0,1.0);\n';
        }

        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628)) {
            if (arg0.isEnabled(EffectType.field_622) || arg0.isEnabled(EffectType.field_635)) {
                var1 += 'vec3 _lh=normalize(_lc.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_622)) {
                var1 += 'float _li=dot(_lh,_n);\n';
                var1 += 'vec3 _lk=_m+_o*clamp(_li,0.0,1.0)+_q*clamp(_li,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.field_623)) {
                    var1 += 'vec3 _ll=reflect(-_n,_lh);\n';
                    var1 += 'float _ln=pow(max(dot(_ll,-_ff),0.0),_le.y)*_ip.a;\n';
                    var1 += 'vec3 _lo=_ln*_o;\n';
                    if (arg0.isEnabled(EffectType.field_641)) {
                        var1 += '_ip.a=_kz.a;\n';
                    }
                } else {
                    var1 += 'vec3 _lo=vec3(0.0,0.0,0.0);\n';
                }
                if (arg0.isEnabled(EffectType.field_624)) {
                    if (ModelGeometryFS.#field_4520.length === 0) {
                        ModelGeometryFS.#method_4207(PointLightConstants.field_658);
                    }
                    var1 += ModelGeometryFS.#field_4520;
                }
            } else {
                var1 += 'vec3 _lk=vec3(1.0,1.0,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_103)) {
                var1 += 'float _kb=_km(_ld,_bl,_bh,_bm,_le.z);\n';
            } else {
                var1 += 'float _kb=1.0;\n';
            }
            if (arg0.isEnabled(EffectType.field_635)) {
                var1 += 'vec3 _lp=reflect(-_ff,-_lh);\n';
                var1 += '_lp.x=-_lp.x;\n';
                var1 += '_lp.y=-_lp.y;\n';
                var1 += '_ip.rgb=textureCube(_cw,_lp).rgb*_ip.a+_ip.rgb*(1.0-_ip.a);\n';
                if (arg0.isEnabled(EffectType.field_641)) {
                    var1 += '_ip.a=_kz.a;\n';
                }
            }
        }
        if (arg0.isEnabled(EffectType.field_641) && arg0.isEnabled(EffectType.field_655)) {
            var1 += '_ip.a=_kz.a;\n';
        }
        if (arg0.isEnabled(EffectType.field_653)) {
            var1 += 'if (_ip.a<=_es) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
            var1 += 'else _ip.a=1.0;\n';
        } else if (arg0.isEnabled(EffectType.field_654)) {
            var1 += 'if (_ip.a<=0.0) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_628)) {
            var1 += 'gl_FragColor=_lc*0.5+0.5;\n';
        } else if (arg0.isEnabled(EffectType.field_649)) {
            var1 += '_ip.xyz=vec3(1.0,1.0,1.0);\n';
            var1 += 'gl_FragColor=_ip;\n';
        } else if (arg0.isEnabled(EffectType.field_642)) {
            if (arg0.isEnabled(EffectType.field_643)) {
                var1 += '_ip=vec4(0.0,0.0,0.0,1.0);\n';
            } else {
                var1 += '_ip=_wn(gl_FragCoord.z);\n';
            }
            var1 += 'gl_FragColor=_ip;\n';
        } else {
            if (arg0.isEnabled(EffectType.field_622)) {
                var1 += '_ip=vec4(_ip.rgb*_lk*_kb+step(1.0,_kb)*_lo,_ip.a);\n';
            } else if (arg0.isEnabled(EffectType.field_621)) {
                var1 += '_ip=vec4(_ip.rgb*_lk,_ip.a);\n';
            }

            if (arg0.isEnabled(EffectType.field_650)) {
                var1 += '_ip.xyz=_sr(_ip.xyz, _re, _rf);\n';
            }
            if (arg0.isEnabled(EffectType.field_632)) {
                var1 += '_ip=_zx(_ip,_ch,_ck,_ci);\n';
            }
            if (arg0.isEnabled(EffectType.field_633)) {
                var1 += 'float _lq=_eg-_ky.y;\n';
                var1 += 'float _lr=0.0;\n';
                var1 += 'if (_lq>0.0) {\n';
                var1 += '	_lr=_lq/(_eg-_eh);\n';
                var1 += '	_lr=clamp(_lr,0.0,1.0);\n';
                var1 += '	_ip=_ip*(1.0-_lr)+vec4(_ee,1.0)*_lr;\n';
                var1 += '}\n';
            }
            var1 += 'gl_FragColor=_ip;\n';
        }

        var1 += '}\n';
        return var1;
    }

    // 855 obf: bootstrap.bnn._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_622)) {
            var1.push(ShaderElement.field_178);
            var1.push(ShaderElement.field_179);
            var1.push(ShaderElement.field_180);
            var1.push(ShaderElement.field_181);
            if (arg0.isEnabled(EffectType.field_624)) {
                var1.push(ShaderElement.field_198);
                var1.push(ShaderElement.field_199);
                var1.push(ShaderElement.field_197);
            }
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && (arg0.isEnabled(EffectType.field_623) || arg0.isEnabled(EffectType.field_635))) {
            var1.push(ShaderElement.field_255);
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1.push(ShaderElement.field_184);
            var1.push(ShaderElement.field_185);
            if (arg0.isEnabled(EffectType.field_627)) {
                var1.push(ShaderElement.field_186);
                var1.push(ShaderElement.field_187);
            }
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_103)) {
            var1.push(ShaderElement.field_195);
            var1.push(ShaderElement.field_193);
            var1.push(ShaderElement.field_196);
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_632)) {
            var1.push(ShaderElement.field_208);
            var1.push(ShaderElement.field_209);
            var1.push(ShaderElement.field_210);
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_633)) {
            var1.push(ShaderElement.field_238);
            var1.push(ShaderElement.field_239);
            var1.push(ShaderElement.field_240);
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_635)) {
            var1.push(ShaderElement.field_217);
        }
        if (arg0.isEnabled(EffectType.field_634)) {
            var1.push(ShaderElement.field_245);
        }
        if (arg0.isEnabled(EffectType.field_653)) {
            var1.push(ShaderElement.field_247);
        }
        return var1;
    }
}
