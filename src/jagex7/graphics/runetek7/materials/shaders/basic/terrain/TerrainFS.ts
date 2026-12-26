import type { EffectList } from '../../../../effects/EffectList';
import { class_89 } from '../../../../../../unidentified/class_89';
import { class_57 } from '../../../../../../unidentified/class_57';
import { class_7 } from '../../../../../../unidentified/class_7';
import { class_55 } from '../../../../../../unidentified/class_55';
import { class_61 } from '../../../../../../unidentified/class_61';
import { EffectType } from '../../../../effects/EffectType';
import { PointLightConstants } from '../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 854 obf: bootstrap.jk.b
// 854 obf: bootstrap.jk
export class TerrainFS {
    // 854 obf: bootstrap.jk.c
    static #field_4454 = '';

    // 854 obf: bootstrap.jk.a
    static #method_4185(arg0: number): void {
        TerrainFS.#field_4454 += 'vec3 _ko;\n';
        TerrainFS.#field_4454 += 'float _kp;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            TerrainFS.#field_4454 += '_ko=_bo[' + var1 + '].xyz-_pt.xyz;\n';
            TerrainFS.#field_4454 += '_kp=clamp(dot(_ld,normalize(_ko)),0.0,1.0);\n';
            TerrainFS.#field_4454 += '_kp*=1.0-clamp(length(_ko)*_bo[' + var1 + '].w,0.0,1.0);\n';
            TerrainFS.#field_4454 += '_kp*=clamp(_bn-' + var1 + '.0, 0.0, 1.0);\n';
            TerrainFS.#field_4454 += '_pf=_pf+_bbo(float(_bp[' + var1 + ']))*_kp;\n';
        }
    }

    private constructor() {}

    // 854 obf: bootstrap.jk._nk
    static method_241(): string {
        {
            return '';
        }
    }

    // 854 obf: bootstrap.jk._no
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_86)) {
            var1 += 'varying vec4 _kv;\n';
            if (arg0.isEnabled(EffectType.field_96)) {
                var1 += 'uniform vec4 _ei;\n';
            }
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_96)) {
                var1 += 'float _la=_rx(gl_FragCoord.xy,_ei.xy);\n';
                var1 += 'if (_la<_ei.z && (1.0/gl_FragCoord.w)<_ei.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
            }
            var1 += 'gl_FragColor=_kv*0.5+0.5;\n';
            var1 += '}\n';
        } else {
            if (arg0.isEnabled(EffectType.field_322)) {
                var1 += 'varying vec4 _kr;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_305)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.field_309)) {
                var1 += 'varying mat4 _kt;\n';
            }
            if (arg0.isEnabled(EffectType.field_315)) {
                var1 += 'varying vec4 _pr;\n';
            }
            if (arg0.isEnabled(EffectType.field_100)) {
                var1 += class_89.method_238(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.field_253)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _kv;\n';
                var1 += 'varying vec4 _pt;\n';
            }
            if (arg0.isEnabled(EffectType.field_305)) {
                var1 += 'uniform vec3 _l;\n';
                var1 += 'uniform vec3 _n;\n';
                var1 += 'uniform vec3 _o;\n';
                var1 += 'uniform vec3 _q;\n';
                if (arg0.isEnabled(EffectType.field_307)) {
                    var1 += 'uniform vec4 _bo[' + PointLightConstants.field_341 + '];\n';
                    var1 += 'uniform int _bp[' + PointLightConstants.field_341 + '];\n';
                    var1 += 'uniform float _bn;\n';
                }
            }
            if (arg0.isEnabled(EffectType.field_309)) {
                var1 += 'uniform sampler2D _v;\n';
                var1 += 'uniform vec3 _w;\n';
                if (arg0.isEnabled(EffectType.field_310)) {
                    var1 += 'uniform sampler2D _x;\n';
                    var1 += 'uniform vec3 _y;\n';
                }
            }
            if (arg0.isEnabled(EffectType.field_253)) {
                var1 += 'uniform sampler2D _bk;\n';
                var1 += 'uniform float _bg;\n';
                var1 += 'uniform mat4 _bi;\n';
                var1 += 'uniform vec4 _bl;\n';
                var1 += 'const mat4 _op=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_314)) {
                var1 += 'uniform vec4 _cc;\n';
                var1 += 'uniform float _cd;\n';
                var1 += 'uniform float _cf;\n';
            }
            if (arg0.isEnabled(EffectType.field_96)) {
                var1 += 'uniform vec4 _ei;\n';
            }
            var1 += class_61.getSource(arg0);
            var1 += class_57.getSource(arg0);
            if (arg0.isEnabled(EffectType.field_309)) {
                var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_339);
            }
            if (arg0.isEnabled(EffectType.field_253)) {
                var1 += class_7.getSource(arg0);
            }
            if (arg0.isEnabled(EffectType.field_314)) {
                var1 += class_55.getSource(arg0);
            }
            if (arg0.isEnabled(EffectType.field_100)) {
                var1 += class_89.method_240(arg0);
            }
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_96)) {
                var1 += 'float _la=_rx(gl_FragCoord.xy,_ei.xy);\n';
                var1 += 'if (_la<_ei.z && (1.0/gl_FragCoord.w)<_ei.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
                var1 += '}\n';
            }
            if (arg0.isEnabled(EffectType.field_309)) {
                if (arg0.isEnabled(EffectType.field_310)) {
                    var1 += 'vec4 _pw=_kt[0];\n';
                    var1 += 'float _py=step(32768.0,_pw.w);\n';
                    var1 += '_pw.w=_pw.w-_py*65536.0;\n';
                    var1 += 'vec4 _qa=_wn(_pw,_v,_x,_py,_w,_y);\n';
                    var1 += 'vec4 _qc=_kt[1];\n';
                    var1 += 'float _qd=step(32768.0,_qc.w);\n';
                    var1 += '_qc.w=_qc.w-_qd*65536.0;\n';
                    var1 += 'vec4 _qf=_wn(_qc,_v,_x,_qd,_w,_y);\n';
                    var1 += 'vec4 _qg=_kt[2];\n';
                    var1 += 'float _qh=step(32768.0,_qg.w);\n';
                    var1 += '_qg.w=_qg.w-_qh*65536.0;\n';
                    var1 += 'vec4 _qj=_wn(_qg,_v,_x,_qh,_w,_y);\n';
                } else {
                    var1 += 'vec4 _qa=_wn(_kt[0],_v,_w);\n';
                    var1 += 'vec4 _qf=_wn(_kt[1],_v,_w);\n';
                    var1 += 'vec4 _qj=_wn(_kt[2],_v,_w);\n';
                }
                var1 += 'vec4 _ql=vec4(_qa*_kt[3].x+_qf*_kt[3].y+_qj*_kt[3].z);\n';
                var1 += 'vec4 _ik=vec4(_ql.rgb*_kr.rgb,_kr.a);\n';
            } else if (arg0.isEnabled(EffectType.field_322)) {
                var1 += 'vec4 _ik=_kr;\n';
            } else if (arg0.isEnabled(EffectType.field_99)) {
                var1 += 'vec4 _ik=vec4(1.0,1.0,1.0,1.0);\n';
            } else if (arg0.isEnabled(EffectType.field_323)) {
                if (arg0.isEnabled(EffectType.field_324)) {
                    var1 += 'vec4 _ik=vec4(0.0,0.0,0.0,1.0);\n';
                } else {
                    var1 += 'vec4 _ik=_wq(gl_FragCoord.z);\n';
                }
            }

            if (arg0.isEnabled(EffectType.field_305)) {
                var1 += 'vec3 _ld=normalize(_kv);\n';
                var1 += 'float _le=dot(_ld,_n);\n';
                var1 += 'vec3 _pf=_l+_o*clamp(_le,0.0,1.0)+_q*clamp(_le,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.field_307)) {
                    if (TerrainFS.#field_4454.length === 0) {
                        TerrainFS.#method_4185(PointLightConstants.field_341);
                    }
                    var1 += TerrainFS.#field_4454;
                }
            } else if (arg0.isEnabled(EffectType.field_304)) {
                var1 += 'vec3 _pf=vec3(1.0,1.0,1.0);\n';
            }

            if (arg0.isEnabled(EffectType.field_253)) {
                var1 += 'float _qm = _kg(_op*_bi*vec4(_pt.xyz,1.0),_bk,_bg,_bl,_pt.w);\n';
                var1 += '_pf*=_qm;\n';
            }
            if (arg0.isEnabled(EffectType.field_86)) {
                var1 += '_pf*=texture2D(_xb,gl_FragCoord.xy*_xd).x;\n';
            }
            if (arg0.isEnabled(EffectType.field_305) || arg0.isEnabled(EffectType.field_304)) {
                var1 += '_ik=vec4(_ik.rgb*_pf,_ik.a);\n';
            }
            if (arg0.isEnabled(EffectType.field_100)) {
                var1 += '_ik.xyz=_sv(_ik.xyz, _rl, _rn);\n';
            }
            if (arg0.isEnabled(EffectType.field_314)) {
                var1 += '_ik=_baf(_ik,_cc,_cf,_cd);\n';
            }
            if (arg0.isEnabled(EffectType.field_315)) {
                var1 += '_ik=_ik*(1.0-_pr.w)+vec4(_pr.rgb,1.0)*_pr.w;\n';
            }
            var1 += 'gl_FragColor=_ik;\n';
            var1 += '}\n';
        }
        return var1;
    }

    // 854 obf: bootstrap.jk._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_96)) {
            var1.push(ShaderElement.field_175);
        }
        if (arg0.isEnabled(EffectType.field_86)) {
        } else {
            if (arg0.isEnabled(EffectType.field_305)) {
                var1.push(ShaderElement.field_108);
                var1.push(ShaderElement.field_109);
                var1.push(ShaderElement.field_110);
                var1.push(ShaderElement.field_111);
                if (arg0.isEnabled(EffectType.field_307)) {
                    var1.push(ShaderElement.field_128);
                    var1.push(ShaderElement.field_129);
                    var1.push(ShaderElement.field_127);
                }
            }
            if (arg0.isEnabled(EffectType.field_309)) {
                var1.push(ShaderElement.field_114);
                var1.push(ShaderElement.field_115);
                if (arg0.isEnabled(EffectType.field_310)) {
                    var1.push(ShaderElement.field_116);
                    var1.push(ShaderElement.field_117);
                }
            }
            if (arg0.isEnabled(EffectType.field_253)) {
                var1.push(ShaderElement.field_125);
                var1.push(ShaderElement.field_123);
                var1.push(ShaderElement.field_124);
                var1.push(ShaderElement.field_126);
            }
            if (arg0.isEnabled(EffectType.field_314)) {
                var1.push(ShaderElement.field_138);
                var1.push(ShaderElement.field_139);
                var1.push(ShaderElement.field_140);
            }
        }
        return var1;
    }
}
