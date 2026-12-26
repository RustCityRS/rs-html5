import type { EffectList } from '../../../../effects/EffectList';
import { class_41 } from '../../../../../../unidentified/class_41';
import { class_7 } from '../../../../../../unidentified/class_7';
import { class_19 } from '../../../../../../unidentified/class_19';
import { class_25 } from '../../../../../../unidentified/class_25';
import { class_115 } from '../../../../../../unidentified/class_115';
import { EffectType } from '../../../../effects/EffectType';
import { PointLightConstants } from '../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 855 obf: bootstrap.bic.b
// 855 obf: bootstrap.bic
export class TerrainFS {
    // 855 obf: bootstrap.bic.c
    static #field_4532 = '';

    // 855 obf: bootstrap.bic.a
    static #method_4209(arg0: number): void {
        TerrainFS.#field_4532 += 'vec3 _kv;\n';
        TerrainFS.#field_4532 += 'float _kw;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            TerrainFS.#field_4532 += '_kv=_bq[' + var1 + '].xyz-_pt.xyz;\n';
            TerrainFS.#field_4532 += '_kw=clamp(dot(_lh,normalize(_kv)),0.0,1.0);\n';
            TerrainFS.#field_4532 += '_kw*=1.0-clamp(length(_kv)*_bq[' + var1 + '].w,0.0,1.0);\n';
            TerrainFS.#field_4532 += '_kw*=clamp(_bo-' + var1 + '.0, 0.0, 1.0);\n';
            TerrainFS.#field_4532 += '_ph=_ph+_bbd(float(_bs[' + var1 + ']))*_kw;\n';
        }
    }

    private constructor() {}

    // 855 obf: bootstrap.bic._ni
    static method_357(): string {
        {
            return '';
        }
    }

    // 855 obf: bootstrap.bic._nk
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_628)) {
            var1 += 'varying vec4 _lc;\n';
            if (arg0.isEnabled(EffectType.field_634)) {
                var1 += 'uniform vec4 _eq;\n';
            }
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_634)) {
                var1 += 'float _lf=_rq(gl_FragCoord.xy,_eq.xy);\n';
                var1 += 'if (_lf<_eq.z && (1.0/gl_FragCoord.w)<_eq.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
            }
            var1 += 'gl_FragColor=_lc*0.5+0.5;\n';
            var1 += '}\n';
        } else {
            if (arg0.isEnabled(EffectType.field_641)) {
                var1 += 'varying vec4 _kz;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_622)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.field_626)) {
                var1 += 'varying mat4 _la;\n';
            }
            if (arg0.isEnabled(EffectType.field_633)) {
                var1 += 'varying vec4 _ps;\n';
            }
            if (arg0.isEnabled(EffectType.field_650)) {
                var1 += class_7.method_365(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.field_103)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _lc;\n';
                var1 += 'varying vec4 _pt;\n';
            }
            if (arg0.isEnabled(EffectType.field_622)) {
                var1 += 'uniform vec3 _m;\n';
                var1 += 'uniform vec3 _n;\n';
                var1 += 'uniform vec3 _o;\n';
                var1 += 'uniform vec3 _q;\n';
                if (arg0.isEnabled(EffectType.field_624)) {
                    var1 += 'uniform vec4 _bq[' + PointLightConstants.field_659 + '];\n';
                    var1 += 'uniform int _bs[' + PointLightConstants.field_659 + '];\n';
                    var1 += 'uniform float _bo;\n';
                }
            }
            if (arg0.isEnabled(EffectType.field_626)) {
                var1 += 'uniform sampler2D _u;\n';
                var1 += 'uniform vec3 _v;\n';
                if (arg0.isEnabled(EffectType.field_627)) {
                    var1 += 'uniform sampler2D _w;\n';
                    var1 += 'uniform vec3 _x;\n';
                }
            }
            if (arg0.isEnabled(EffectType.field_103)) {
                var1 += 'uniform sampler2D _bl;\n';
                var1 += 'uniform float _bh;\n';
                var1 += 'uniform mat4 _bj;\n';
                var1 += 'uniform vec4 _bm;\n';
                var1 += 'const mat4 _os=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_632)) {
                var1 += 'uniform vec4 _ch;\n';
                var1 += 'uniform float _ci;\n';
                var1 += 'uniform float _ck;\n';
            }
            if (arg0.isEnabled(EffectType.field_634)) {
                var1 += 'uniform vec4 _eq;\n';
            }
            var1 += class_115.getSource(arg0);
            var1 += class_41.getSource(arg0);
            if (arg0.isEnabled(EffectType.field_626)) {
                var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_42);
            }
            if (arg0.isEnabled(EffectType.field_103)) {
                var1 += class_25.getSource(arg0);
            }
            if (arg0.isEnabled(EffectType.field_632)) {
                var1 += class_19.getSource(arg0);
            }
            if (arg0.isEnabled(EffectType.field_650)) {
                var1 += class_7.method_367(arg0);
            }
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_634)) {
                var1 += 'float _lf=_rq(gl_FragCoord.xy,_eq.xy);\n';
                var1 += 'if (_lf<_eq.z && (1.0/gl_FragCoord.w)<_eq.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
                var1 += '}\n';
            }
            if (arg0.isEnabled(EffectType.field_626)) {
                if (arg0.isEnabled(EffectType.field_627)) {
                    var1 += 'vec4 _pw=_la[0];\n';
                    var1 += 'float _py=step(32768.0,_pw.w);\n';
                    var1 += '_pw.w=_pw.w-_py*65536.0;\n';
                    var1 += 'vec4 _pz=_wk(_pw,_u,_w,_py,_v,_x);\n';
                    var1 += 'vec4 _qb=_la[1];\n';
                    var1 += 'float _qc=step(32768.0,_qb.w);\n';
                    var1 += '_qb.w=_qb.w-_qc*65536.0;\n';
                    var1 += 'vec4 _qd=_wk(_qb,_u,_w,_qc,_v,_x);\n';
                    var1 += 'vec4 _qf=_la[2];\n';
                    var1 += 'float _qg=step(32768.0,_qf.w);\n';
                    var1 += '_qf.w=_qf.w-_qg*65536.0;\n';
                    var1 += 'vec4 _qi=_wk(_qf,_u,_w,_qg,_v,_x);\n';
                } else {
                    var1 += 'vec4 _pz=_wk(_la[0],_u,_v);\n';
                    var1 += 'vec4 _qd=_wk(_la[1],_u,_v);\n';
                    var1 += 'vec4 _qi=_wk(_la[2],_u,_v);\n';
                }
                var1 += 'vec4 _qj=vec4(_pz*_la[3].x+_qd*_la[3].y+_qi*_la[3].z);\n';
                var1 += 'vec4 _ip=vec4(_qj.rgb*_kz.rgb,_kz.a);\n';
            } else if (arg0.isEnabled(EffectType.field_641)) {
                var1 += 'vec4 _ip=_kz;\n';
            } else if (arg0.isEnabled(EffectType.field_649)) {
                var1 += 'vec4 _ip=vec4(1.0,1.0,1.0,1.0);\n';
            } else if (arg0.isEnabled(EffectType.field_642)) {
                if (arg0.isEnabled(EffectType.field_643)) {
                    var1 += 'vec4 _ip=vec4(0.0,0.0,0.0,1.0);\n';
                } else {
                    var1 += 'vec4 _ip=_wn(gl_FragCoord.z);\n';
                }
            }

            if (arg0.isEnabled(EffectType.field_622)) {
                var1 += 'vec3 _lh=normalize(_lc);\n';
                var1 += 'float _li=dot(_lh,_n);\n';
                var1 += 'vec3 _ph=_m+_o*clamp(_li,0.0,1.0)+_q*clamp(_li,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.field_624)) {
                    if (TerrainFS.#field_4532.length === 0) {
                        TerrainFS.#method_4209(PointLightConstants.field_659);
                    }
                    var1 += TerrainFS.#field_4532;
                }
            } else if (arg0.isEnabled(EffectType.field_621)) {
                var1 += 'vec3 _ph=vec3(1.0,1.0,1.0);\n';
            }

            if (arg0.isEnabled(EffectType.field_103)) {
                var1 += 'float _qk = _km(_os*_bj*vec4(_pt.xyz,1.0),_bl,_bh,_bm,_pt.w);\n';
                var1 += '_ph*=_qk;\n';
            }
            if (arg0.isEnabled(EffectType.field_628)) {
                var1 += '_ph*=texture2D(_wy,gl_FragCoord.xy*_wz).x;\n';
            }
            if (arg0.isEnabled(EffectType.field_622) || arg0.isEnabled(EffectType.field_621)) {
                var1 += '_ip=vec4(_ip.rgb*_ph,_ip.a);\n';
            }
            if (arg0.isEnabled(EffectType.field_650)) {
                var1 += '_ip.xyz=_sr(_ip.xyz, _re, _rf);\n';
            }
            if (arg0.isEnabled(EffectType.field_632)) {
                var1 += '_ip=_zx(_ip,_ch,_ck,_ci);\n';
            }
            if (arg0.isEnabled(EffectType.field_633)) {
                var1 += '_ip=_ip*(1.0-_ps.w)+vec4(_ps.rgb,1.0)*_ps.w;\n';
            }
            var1 += 'gl_FragColor=_ip;\n';
            var1 += '}\n';
        }
        return var1;
    }

    // 855 obf: bootstrap.bic._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_634)) {
            var1.push(ShaderElement.field_245);
        }
        if (arg0.isEnabled(EffectType.field_628)) {
        } else {
            if (arg0.isEnabled(EffectType.field_622)) {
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
            if (arg0.isEnabled(EffectType.field_626)) {
                var1.push(ShaderElement.field_184);
                var1.push(ShaderElement.field_185);
                if (arg0.isEnabled(EffectType.field_627)) {
                    var1.push(ShaderElement.field_186);
                    var1.push(ShaderElement.field_187);
                }
            }
            if (arg0.isEnabled(EffectType.field_103)) {
                var1.push(ShaderElement.field_195);
                var1.push(ShaderElement.field_193);
                var1.push(ShaderElement.field_194);
                var1.push(ShaderElement.field_196);
            }
            if (arg0.isEnabled(EffectType.field_632)) {
                var1.push(ShaderElement.field_208);
                var1.push(ShaderElement.field_209);
                var1.push(ShaderElement.field_210);
            }
        }
        return var1;
    }
}
