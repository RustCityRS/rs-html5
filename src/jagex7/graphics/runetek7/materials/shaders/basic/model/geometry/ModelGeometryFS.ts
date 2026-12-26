import type { EffectList } from '../../../../../effects/EffectList';
import { class_108 } from '../../../../../../../unidentified/class_108';
import { class_91 } from '../../../../../../../unidentified/class_91';
import { class_27 } from '../../../../../../../unidentified/class_27';
import { class_119 } from '../../../../../../../unidentified/class_119';
import { class_151 } from '../../../../../../../unidentified/class_151';
import { EffectType } from '../../../../../effects/EffectType';
import { PointLightConstants } from '../../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../../ShaderElement';
import { TextureAtlasLookup } from '../../../shared/TextureAtlasLookup';

// 783 obf: bootstrap.mn.b
// 783 obf: bootstrap.mn
export class ModelGeometryFS {
    // 783 obf: bootstrap.mn.c
    static #field_4487 = '';

    // 783 obf: bootstrap.mn.a
    static #method_4173(arg0: number): void {
        ModelGeometryFS.#field_4487 += 'vec3 _kq;\n';
        ModelGeometryFS.#field_4487 += 'float _ks;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            ModelGeometryFS.#field_4487 += '_kq=_bu[' + var1 + '].xyz-_kt.xyz;\n';
            ModelGeometryFS.#field_4487 += '_ks=clamp(dot(_lg,normalize(_kq)),0.0,1.0);\n';
            ModelGeometryFS.#field_4487 += '_ks*=1.0-clamp(length(_kq)*_bu[' + var1 + '].w,0.0,1.0);\n';
            ModelGeometryFS.#field_4487 += '_ks*=clamp(_bs-' + var1 + '.0, 0.0, 1.0);\n';
            ModelGeometryFS.#field_4487 += '_lj=_lj+_bbi(float(_bw[' + var1 + ']))*_ks;\n';
        }
    }

    private constructor() {}

    // 783 obf: bootstrap.mn._mw
    static method_201(): string {
        {
            return '';
        }
    }

    // 783 obf: bootstrap.mn._mz
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && (arg0.isEnabled(EffectType.field_398) || arg0.isEnabled(EffectType.field_406))) {
            var1 += 'varying vec4 _kt;\n';
        }
        if (arg0.isEnabled(EffectType.field_413)) {
            var1 += 'varying vec4 _ku;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += 'varying vec4 _kv;\n';
            if (arg0.isEnabled(EffectType.field_401)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_369)) {
            var1 += 'varying vec4 _kw;\n';
        } else if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && (arg0.isEnabled(EffectType.field_396) || arg0.isEnabled(EffectType.field_407))) {
            var1 += 'varying vec3 _kw;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_396) && arg0.isEnabled(EffectType.field_397)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_151)) {
            var1 += 'varying vec4 _ky;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _la;\n';
        }
        if (arg0.isEnabled(EffectType.field_382)) {
            var1 += class_151.method_670(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_396)) {
            var1 += 'uniform vec3 _p;\n';
            var1 += 'uniform vec3 _q;\n';
            var1 += 'uniform vec3 _s;\n';
            var1 += 'uniform vec3 _u;\n';
            if (arg0.isEnabled(EffectType.field_398)) {
                var1 += 'uniform vec4 _bu[' + PointLightConstants.field_848 + '];\n';
                var1 += 'uniform int _bw[' + PointLightConstants.field_848 + '];\n';
                var1 += 'uniform float _bs;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && (arg0.isEnabled(EffectType.field_397) || arg0.isEnabled(EffectType.field_407))) {
            var1 += 'uniform vec3 _fa;\n';
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += 'uniform sampler2D _y;\n';
            var1 += 'uniform vec3 _z;\n';
            if (arg0.isEnabled(EffectType.field_401)) {
                var1 += 'uniform sampler2D _ba;\n';
                var1 += 'uniform vec3 _bc;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_151)) {
            var1 += 'uniform sampler2D _bp;\n';
            var1 += 'uniform float _bm;\n';
            var1 += 'uniform vec4 _br;\n';
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_405)) {
            var1 += 'uniform vec4 _ci;\n';
            var1 += 'uniform float _cj;\n';
            var1 += 'uniform float _ck;\n';
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_406)) {
            var1 += 'uniform vec4 _ed;\n';
            var1 += 'uniform float _ef;\n';
            var1 += 'uniform float _eg;\n';
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_407)) {
            var1 += 'uniform samplerCube _cv;\n';
        }
        if (arg0.isEnabled(EffectType.field_378)) {
            var1 += 'uniform vec4 _em;\n';
        }
        if (arg0.isEnabled(EffectType.field_423)) {
            var1 += 'uniform float _ep;\n';
        }
        var1 += class_108.getSource(arg0);
        var1 += class_27.getSource(arg0);
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_151)) {
            var1 += class_91.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_405)) {
            var1 += class_119.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_382)) {
            var1 += class_151.method_672(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_378)) {
            var1 += 'float _lc=_ru(gl_FragCoord.xy,_em.xy);\n';
            var1 += 'if (_lc<_em.z && (1.0/gl_FragCoord.w)<_em.w) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            if (arg0.isEnabled(EffectType.field_401)) {
                var1 += 'vec4 _le=_wf(_kv,_y,_ba,_la.x,_z,_bc);\n';
            } else {
                var1 += 'vec4 _le=_wf(_kv,_y,_z);\n';
            }
            if (arg0.isEnabled(EffectType.field_413)) {
                var1 += 'vec4 _il=_le*_ku;\n';
            } else {
                var1 += 'vec4 _il=_le;\n';
            }
        } else if (arg0.isEnabled(EffectType.field_413)) {
            var1 += 'vec4 _il=_ku;\n';
        } else {
            var1 += 'vec4 _il=vec4(0.0,0.0,0.0,1.0);\n';
        }

        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369)) {
            if (arg0.isEnabled(EffectType.field_396) || arg0.isEnabled(EffectType.field_407)) {
                var1 += 'vec3 _lg=normalize(_kw.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_396)) {
                var1 += 'float _lh=dot(_lg,_q);\n';
                var1 += 'vec3 _lj=_p+_s*clamp(_lh,0.0,1.0)+_u*clamp(_lh,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.field_397)) {
                    var1 += 'vec3 _ll=reflect(-_q,_lg);\n';
                    var1 += 'float _ln=pow(max(dot(_ll,-_fa),0.0),_la.y)*_il.a;\n';
                    var1 += 'vec3 _lp=_ln*_s;\n';
                    if (arg0.isEnabled(EffectType.field_413)) {
                        var1 += '_il.a=_ku.a;\n';
                    }
                } else {
                    var1 += 'vec3 _lp=vec3(0.0,0.0,0.0);\n';
                }
                if (arg0.isEnabled(EffectType.field_398)) {
                    if (ModelGeometryFS.#field_4487.length === 0) {
                        ModelGeometryFS.#method_4173(PointLightConstants.field_848);
                    }
                    var1 += ModelGeometryFS.#field_4487;
                }
            } else {
                var1 += 'vec3 _lj=vec3(1.0,1.0,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_151)) {
                var1 += 'float _jx=_kh(_ky,_bp,_bm,_br,_la.z);\n';
            } else {
                var1 += 'float _jx=1.0;\n';
            }
            if (arg0.isEnabled(EffectType.field_407)) {
                var1 += 'vec3 _lq=reflect(-_fa,-_lg);\n';
                var1 += '_lq.x=-_lq.x;\n';
                var1 += '_lq.y=-_lq.y;\n';
                var1 += '_il.rgb=textureCube(_cv,_lq).rgb*_il.a+_il.rgb*(1.0-_il.a);\n';
                if (arg0.isEnabled(EffectType.field_413)) {
                    var1 += '_il.a=_ku.a;\n';
                }
            }
        }
        if (arg0.isEnabled(EffectType.field_413) && arg0.isEnabled(EffectType.field_425)) {
            var1 += '_il.a=_ku.a;\n';
        }
        if (arg0.isEnabled(EffectType.field_423)) {
            var1 += 'if (_il.a<=_ep) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
            var1 += 'else _il.a=1.0;\n';
        } else if (arg0.isEnabled(EffectType.field_424)) {
            var1 += 'if (_il.a<=0.0) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_369)) {
            var1 += 'gl_FragColor=_kw*0.5+0.5;\n';
        } else if (arg0.isEnabled(EffectType.field_381)) {
            var1 += '_il.xyz=vec3(1.0,1.0,1.0);\n';
            var1 += 'gl_FragColor=_il;\n';
        } else if (arg0.isEnabled(EffectType.field_414)) {
            if (arg0.isEnabled(EffectType.field_415)) {
                var1 += '_il=vec4(0.0,0.0,0.0,1.0);\n';
            } else {
                var1 += '_il=_wj(gl_FragCoord.z);\n';
            }
            var1 += 'gl_FragColor=_il;\n';
        } else {
            if (arg0.isEnabled(EffectType.field_396)) {
                var1 += '_il=vec4(_il.rgb*_lj*_jx+step(1.0,_jx)*_lp,_il.a);\n';
            } else if (arg0.isEnabled(EffectType.field_395)) {
                var1 += '_il=vec4(_il.rgb*_lj,_il.a);\n';
            }

            if (arg0.isEnabled(EffectType.field_382)) {
                var1 += '_il.xyz=_sr(_il.xyz, _rh, _ri);\n';
            }
            if (arg0.isEnabled(EffectType.field_405)) {
                var1 += '_il=_zx(_il,_ci,_ck,_cj);\n';
            }
            if (arg0.isEnabled(EffectType.field_406)) {
                var1 += 'float _lr=_ef-_kt.y;\n';
                var1 += 'float _ls=0.0;\n';
                var1 += 'if (_lr>0.0) {\n';
                var1 += '	_ls=_lr/(_ef-_eg);\n';
                var1 += '	_ls=clamp(_ls,0.0,1.0);\n';
                var1 += '	_il=_il*(1.0-_ls)+vec4(_ed,1.0)*_ls;\n';
                var1 += '}\n';
            }
            var1 += 'gl_FragColor=_il;\n';
        }

        var1 += '}\n';
        return var1;
    }

    // 783 obf: bootstrap.mn._nf
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_396)) {
            var1.push(ShaderElement.field_236);
            var1.push(ShaderElement.field_237);
            var1.push(ShaderElement.field_238);
            var1.push(ShaderElement.field_239);
            if (arg0.isEnabled(EffectType.field_398)) {
                var1.push(ShaderElement.field_256);
                var1.push(ShaderElement.field_257);
                var1.push(ShaderElement.field_255);
            }
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && (arg0.isEnabled(EffectType.field_397) || arg0.isEnabled(EffectType.field_407))) {
            var1.push(ShaderElement.field_313);
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1.push(ShaderElement.field_242);
            var1.push(ShaderElement.field_243);
            if (arg0.isEnabled(EffectType.field_401)) {
                var1.push(ShaderElement.field_244);
                var1.push(ShaderElement.field_245);
            }
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_151)) {
            var1.push(ShaderElement.field_253);
            var1.push(ShaderElement.field_251);
            var1.push(ShaderElement.field_254);
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_405)) {
            var1.push(ShaderElement.field_266);
            var1.push(ShaderElement.field_267);
            var1.push(ShaderElement.field_268);
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_406)) {
            var1.push(ShaderElement.field_296);
            var1.push(ShaderElement.field_297);
            var1.push(ShaderElement.field_298);
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_407)) {
            var1.push(ShaderElement.field_275);
        }
        if (arg0.isEnabled(EffectType.field_378)) {
            var1.push(ShaderElement.field_303);
        }
        if (arg0.isEnabled(EffectType.field_423)) {
            var1.push(ShaderElement.field_305);
        }
        return var1;
    }
}
