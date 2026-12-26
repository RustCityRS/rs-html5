import type { EffectList } from '../../../../effects/EffectList';
import { class_183 } from '../../../../../../unidentified/class_183';
import { class_178 } from '../../../../../../unidentified/class_178';
import { class_109 } from '../../../../../../unidentified/class_109';
import { class_90 } from '../../../../../../unidentified/class_90';
import { class_15 } from '../../../../../../unidentified/class_15';
import { EffectType } from '../../../../effects/EffectType';
import { PointLightConstants } from '../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 789 obf: bootstrap.ee.b
// 789 obf: bootstrap.ee
export class TerrainFS {
    // 789 obf: bootstrap.ee.c
    static #field_4515 = '';

    // 789 obf: bootstrap.ee.a
    static #method_4143(arg0: number): void {
        TerrainFS.#field_4515 += 'vec3 _kn;\n';
        TerrainFS.#field_4515 += 'float _kp;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            TerrainFS.#field_4515 += '_kn=_br[' + var1 + '].xyz-_pv.xyz;\n';
            TerrainFS.#field_4515 += '_kp=clamp(dot(_lc,normalize(_kn)),0.0,1.0);\n';
            TerrainFS.#field_4515 += '_kp*=1.0-clamp(length(_kn)*_br[' + var1 + '].w,0.0,1.0);\n';
            TerrainFS.#field_4515 += '_kp*=clamp(_bq-' + var1 + '.0, 0.0, 1.0);\n';
            TerrainFS.#field_4515 += '_pi=_pi+_bbh(float(_bt[' + var1 + ']))*_kp;\n';
        }
    }

    private constructor() {}

    // 789 obf: bootstrap.ee._mz
    static method_461(): string {
        {
            return '';
        }
    }

    // 789 obf: bootstrap.ee._nf
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_541)) {
            var1 += 'varying vec4 _kw;\n';
            if (arg0.isEnabled(EffectType.field_549)) {
                var1 += 'uniform vec4 _eo;\n';
            }
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_549)) {
                var1 += 'float _kz=_rw(gl_FragCoord.xy,_eo.xy);\n';
                var1 += 'if (_kz<_eo.z && (1.0/gl_FragCoord.w)<_eo.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
            }
            var1 += 'gl_FragColor=_kw*0.5+0.5;\n';
            var1 += '}\n';
        } else {
            if (arg0.isEnabled(EffectType.field_610)) {
                var1 += 'varying vec4 _ks;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_593)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.field_597)) {
                var1 += 'varying mat4 _ku;\n';
            }
            if (arg0.isEnabled(EffectType.field_603)) {
                var1 += 'varying vec4 _pt;\n';
            }
            if (arg0.isEnabled(EffectType.field_553)) {
                var1 += class_183.method_463(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.field_251)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _kw;\n';
                var1 += 'varying vec4 _pv;\n';
            }
            if (arg0.isEnabled(EffectType.field_593)) {
                var1 += 'uniform vec3 _o;\n';
                var1 += 'uniform vec3 _p;\n';
                var1 += 'uniform vec3 _q;\n';
                var1 += 'uniform vec3 _s;\n';
                if (arg0.isEnabled(EffectType.field_595)) {
                    var1 += 'uniform vec4 _br[' + PointLightConstants.field_632 + '];\n';
                    var1 += 'uniform int _bt[' + PointLightConstants.field_632 + '];\n';
                    var1 += 'uniform float _bq;\n';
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
                var1 += 'uniform mat4 _bm;\n';
                var1 += 'uniform vec4 _bp;\n';
                var1 += 'const mat4 _ot=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_602)) {
                var1 += 'uniform vec4 _ch;\n';
                var1 += 'uniform float _cj;\n';
                var1 += 'uniform float _cl;\n';
            }
            if (arg0.isEnabled(EffectType.field_549)) {
                var1 += 'uniform vec4 _eo;\n';
            }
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
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_549)) {
                var1 += 'float _kz=_rw(gl_FragCoord.xy,_eo.xy);\n';
                var1 += 'if (_kz<_eo.z && (1.0/gl_FragCoord.w)<_eo.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
                var1 += '}\n';
            }
            if (arg0.isEnabled(EffectType.field_597)) {
                if (arg0.isEnabled(EffectType.field_598)) {
                    var1 += 'vec4 _pz=_ku[0];\n';
                    var1 += 'float _qb=step(32768.0,_pz.w);\n';
                    var1 += '_pz.w=_pz.w-_qb*65536.0;\n';
                    var1 += 'vec4 _qd=_wl(_pz,_w,_z,_qb,_x,_ba);\n';
                    var1 += 'vec4 _qf=_ku[1];\n';
                    var1 += 'float _qh=step(32768.0,_qf.w);\n';
                    var1 += '_qf.w=_qf.w-_qh*65536.0;\n';
                    var1 += 'vec4 _qj=_wl(_qf,_w,_z,_qh,_x,_ba);\n';
                    var1 += 'vec4 _qk=_ku[2];\n';
                    var1 += 'float _qm=step(32768.0,_qk.w);\n';
                    var1 += '_qk.w=_qk.w-_qm*65536.0;\n';
                    var1 += 'vec4 _qo=_wl(_qk,_w,_z,_qm,_x,_ba);\n';
                } else {
                    var1 += 'vec4 _qd=_wl(_ku[0],_w,_x);\n';
                    var1 += 'vec4 _qj=_wl(_ku[1],_w,_x);\n';
                    var1 += 'vec4 _qo=_wl(_ku[2],_w,_x);\n';
                }
                var1 += 'vec4 _qp=vec4(_qd*_ku[3].x+_qj*_ku[3].y+_qo*_ku[3].z);\n';
                var1 += 'vec4 _ij=vec4(_qp.rgb*_ks.rgb,_ks.a);\n';
            } else if (arg0.isEnabled(EffectType.field_610)) {
                var1 += 'vec4 _ij=_ks;\n';
            } else if (arg0.isEnabled(EffectType.field_552)) {
                var1 += 'vec4 _ij=vec4(1.0,1.0,1.0,1.0);\n';
            } else if (arg0.isEnabled(EffectType.field_611)) {
                if (arg0.isEnabled(EffectType.field_612)) {
                    var1 += 'vec4 _ij=vec4(0.0,0.0,0.0,1.0);\n';
                } else {
                    var1 += 'vec4 _ij=_wo(gl_FragCoord.z);\n';
                }
            }

            if (arg0.isEnabled(EffectType.field_593)) {
                var1 += 'vec3 _lc=normalize(_kw);\n';
                var1 += 'float _le=dot(_lc,_p);\n';
                var1 += 'vec3 _pi=_o+_q*clamp(_le,0.0,1.0)+_s*clamp(_le,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.field_595)) {
                    if (TerrainFS.#field_4515.length === 0) {
                        TerrainFS.#method_4143(PointLightConstants.field_632);
                    }
                    var1 += TerrainFS.#field_4515;
                }
            } else if (arg0.isEnabled(EffectType.field_592)) {
                var1 += 'vec3 _pi=vec3(1.0,1.0,1.0);\n';
            }

            if (arg0.isEnabled(EffectType.field_251)) {
                var1 += 'float _qr = _kf(_ot*_bm*vec4(_pv.xyz,1.0),_bn,_bl,_bp,_pv.w);\n';
                var1 += '_pi*=_qr;\n';
            }
            if (arg0.isEnabled(EffectType.field_541)) {
                var1 += '_pi*=texture2D(_wz,gl_FragCoord.xy*_xa).x;\n';
            }
            if (arg0.isEnabled(EffectType.field_593) || arg0.isEnabled(EffectType.field_592)) {
                var1 += '_ij=vec4(_ij.rgb*_pi,_ij.a);\n';
            }
            if (arg0.isEnabled(EffectType.field_553)) {
                var1 += '_ij.xyz=_sv(_ij.xyz, _rl, _rn);\n';
            }
            if (arg0.isEnabled(EffectType.field_602)) {
                var1 += '_ij=_zw(_ij,_ch,_cl,_cj);\n';
            }
            if (arg0.isEnabled(EffectType.field_603)) {
                var1 += '_ij=_ij*(1.0-_pt.w)+vec4(_pt.rgb,1.0)*_pt.w;\n';
            }
            var1 += 'gl_FragColor=_ij;\n';
            var1 += '}\n';
        }
        return var1;
    }

    // 789 obf: bootstrap.ee._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_549)) {
            var1.push(ShaderElement.field_414);
        }
        if (arg0.isEnabled(EffectType.field_541)) {
        } else {
            if (arg0.isEnabled(EffectType.field_593)) {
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
                var1.push(ShaderElement.field_363);
                var1.push(ShaderElement.field_365);
            }
            if (arg0.isEnabled(EffectType.field_602)) {
                var1.push(ShaderElement.field_377);
                var1.push(ShaderElement.field_378);
                var1.push(ShaderElement.field_379);
            }
        }
        return var1;
    }
}
