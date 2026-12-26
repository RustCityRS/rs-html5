import type { EffectList } from '../../../../effects/EffectList';
import { class_108 } from '../../../../../../unidentified/class_108';
import { class_91 } from '../../../../../../unidentified/class_91';
import { class_27 } from '../../../../../../unidentified/class_27';
import { class_119 } from '../../../../../../unidentified/class_119';
import { class_151 } from '../../../../../../unidentified/class_151';
import { EffectType } from '../../../../effects/EffectType';
import { PointLightConstants } from '../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 783 obf: bootstrap.bet.b
// 783 obf: bootstrap.bet
export class TerrainFS {
    // 783 obf: bootstrap.bet.c
    static #field_4506 = '';

    // 783 obf: bootstrap.bet.a
    static #method_4174(arg0: number): void {
        TerrainFS.#field_4506 += 'vec3 _kq;\n';
        TerrainFS.#field_4506 += 'float _ks;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            TerrainFS.#field_4506 += '_kq=_bu[' + var1 + '].xyz-_ps.xyz;\n';
            TerrainFS.#field_4506 += '_ks=clamp(dot(_lg,normalize(_kq)),0.0,1.0);\n';
            TerrainFS.#field_4506 += '_ks*=1.0-clamp(length(_kq)*_bu[' + var1 + '].w,0.0,1.0);\n';
            TerrainFS.#field_4506 += '_ks*=clamp(_bs-' + var1 + '.0, 0.0, 1.0);\n';
            TerrainFS.#field_4506 += '_pg=_pg+_bbi(float(_bw[' + var1 + ']))*_ks;\n';
        }
    }

    private constructor() {}

    // 783 obf: bootstrap.bet._mw
    static method_201(): string {
        {
            return '';
        }
    }

    // 783 obf: bootstrap.bet._mz
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_369)) {
            var1 += 'varying vec4 _kw;\n';
            if (arg0.isEnabled(EffectType.field_378)) {
                var1 += 'uniform vec4 _em;\n';
            }
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_378)) {
                var1 += 'float _lc=_ru(gl_FragCoord.xy,_em.xy);\n';
                var1 += 'if (_lc<_em.z && (1.0/gl_FragCoord.w)<_em.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
            }
            var1 += 'gl_FragColor=_kw*0.5+0.5;\n';
            var1 += '}\n';
        } else {
            if (arg0.isEnabled(EffectType.field_413)) {
                var1 += 'varying vec4 _ku;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_396)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.field_400)) {
                var1 += 'varying mat4 _kv;\n';
            }
            if (arg0.isEnabled(EffectType.field_406)) {
                var1 += 'varying vec4 _pr;\n';
            }
            if (arg0.isEnabled(EffectType.field_382)) {
                var1 += class_151.method_670(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.field_151)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _kw;\n';
                var1 += 'varying vec4 _ps;\n';
            }
            if (arg0.isEnabled(EffectType.field_396)) {
                var1 += 'uniform vec3 _p;\n';
                var1 += 'uniform vec3 _q;\n';
                var1 += 'uniform vec3 _s;\n';
                var1 += 'uniform vec3 _u;\n';
                if (arg0.isEnabled(EffectType.field_398)) {
                    var1 += 'uniform vec4 _bu[' + PointLightConstants.field_849 + '];\n';
                    var1 += 'uniform int _bw[' + PointLightConstants.field_849 + '];\n';
                    var1 += 'uniform float _bs;\n';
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
                var1 += 'uniform mat4 _bo;\n';
                var1 += 'uniform vec4 _br;\n';
                var1 += 'const mat4 _ot=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_405)) {
                var1 += 'uniform vec4 _ci;\n';
                var1 += 'uniform float _cj;\n';
                var1 += 'uniform float _ck;\n';
            }
            if (arg0.isEnabled(EffectType.field_378)) {
                var1 += 'uniform vec4 _em;\n';
            }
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
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_378)) {
                var1 += 'float _lc=_ru(gl_FragCoord.xy,_em.xy);\n';
                var1 += 'if (_lc<_em.z && (1.0/gl_FragCoord.w)<_em.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
                var1 += '}\n';
            }
            if (arg0.isEnabled(EffectType.field_400)) {
                if (arg0.isEnabled(EffectType.field_401)) {
                    var1 += 'vec4 _pv=_kv[0];\n';
                    var1 += 'float _px=step(32768.0,_pv.w);\n';
                    var1 += '_pv.w=_pv.w-_px*65536.0;\n';
                    var1 += 'vec4 _py=_wf(_pv,_y,_ba,_px,_z,_bc);\n';
                    var1 += 'vec4 _pz=_kv[1];\n';
                    var1 += 'float _qb=step(32768.0,_pz.w);\n';
                    var1 += '_pz.w=_pz.w-_qb*65536.0;\n';
                    var1 += 'vec4 _qd=_wf(_pz,_y,_ba,_qb,_z,_bc);\n';
                    var1 += 'vec4 _qf=_kv[2];\n';
                    var1 += 'float _qh=step(32768.0,_qf.w);\n';
                    var1 += '_qf.w=_qf.w-_qh*65536.0;\n';
                    var1 += 'vec4 _qi=_wf(_qf,_y,_ba,_qh,_z,_bc);\n';
                } else {
                    var1 += 'vec4 _py=_wf(_kv[0],_y,_z);\n';
                    var1 += 'vec4 _qd=_wf(_kv[1],_y,_z);\n';
                    var1 += 'vec4 _qi=_wf(_kv[2],_y,_z);\n';
                }
                var1 += 'vec4 _qj=vec4(_py*_kv[3].x+_qd*_kv[3].y+_qi*_kv[3].z);\n';
                var1 += 'vec4 _il=vec4(_qj.rgb*_ku.rgb,_ku.a);\n';
            } else if (arg0.isEnabled(EffectType.field_413)) {
                var1 += 'vec4 _il=_ku;\n';
            } else if (arg0.isEnabled(EffectType.field_381)) {
                var1 += 'vec4 _il=vec4(1.0,1.0,1.0,1.0);\n';
            } else if (arg0.isEnabled(EffectType.field_414)) {
                if (arg0.isEnabled(EffectType.field_415)) {
                    var1 += 'vec4 _il=vec4(0.0,0.0,0.0,1.0);\n';
                } else {
                    var1 += 'vec4 _il=_wj(gl_FragCoord.z);\n';
                }
            }

            if (arg0.isEnabled(EffectType.field_396)) {
                var1 += 'vec3 _lg=normalize(_kw);\n';
                var1 += 'float _lh=dot(_lg,_q);\n';
                var1 += 'vec3 _pg=_p+_s*clamp(_lh,0.0,1.0)+_u*clamp(_lh,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.field_398)) {
                    if (TerrainFS.#field_4506.length === 0) {
                        TerrainFS.#method_4174(PointLightConstants.field_849);
                    }
                    var1 += TerrainFS.#field_4506;
                }
            } else if (arg0.isEnabled(EffectType.field_395)) {
                var1 += 'vec3 _pg=vec3(1.0,1.0,1.0);\n';
            }

            if (arg0.isEnabled(EffectType.field_151)) {
                var1 += 'float _qk = _kh(_ot*_bo*vec4(_ps.xyz,1.0),_bp,_bm,_br,_ps.w);\n';
                var1 += '_pg*=_qk;\n';
            }
            if (arg0.isEnabled(EffectType.field_369)) {
                var1 += '_pg*=texture2D(_wt,gl_FragCoord.xy*_wv).x;\n';
            }
            if (arg0.isEnabled(EffectType.field_396) || arg0.isEnabled(EffectType.field_395)) {
                var1 += '_il=vec4(_il.rgb*_pg,_il.a);\n';
            }
            if (arg0.isEnabled(EffectType.field_382)) {
                var1 += '_il.xyz=_sr(_il.xyz, _rh, _ri);\n';
            }
            if (arg0.isEnabled(EffectType.field_405)) {
                var1 += '_il=_zx(_il,_ci,_ck,_cj);\n';
            }
            if (arg0.isEnabled(EffectType.field_406)) {
                var1 += '_il=_il*(1.0-_pr.w)+vec4(_pr.rgb,1.0)*_pr.w;\n';
            }
            var1 += 'gl_FragColor=_il;\n';
            var1 += '}\n';
        }
        return var1;
    }

    // 783 obf: bootstrap.bet._nf
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_378)) {
            var1.push(ShaderElement.field_303);
        }
        if (arg0.isEnabled(EffectType.field_369)) {
        } else {
            if (arg0.isEnabled(EffectType.field_396)) {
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
                var1.push(ShaderElement.field_252);
                var1.push(ShaderElement.field_254);
            }
            if (arg0.isEnabled(EffectType.field_405)) {
                var1.push(ShaderElement.field_266);
                var1.push(ShaderElement.field_267);
                var1.push(ShaderElement.field_268);
            }
        }
        return var1;
    }
}
