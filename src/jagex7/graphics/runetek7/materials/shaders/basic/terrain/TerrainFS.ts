import type { EffectList } from '../../../../effects/EffectList';
import { class_75 } from '../../../../../../unidentified/class_75';
import { class_45 } from '../../../../../../unidentified/class_45';
import { class_33 } from '../../../../../../unidentified/class_33';
import { class_13 } from '../../../../../../unidentified/class_13';
import { class_73 } from '../../../../../../unidentified/class_73';
import { EffectType } from '../../../../effects/EffectType';
import { PointLightConstants } from '../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 822 obf: bootstrap.wv.b
// 822 obf: bootstrap.wv
export class TerrainFS {
    // 822 obf: bootstrap.wv.c
    static #field_4481 = '';

    // 822 obf: bootstrap.wv.a
    static #method_4149(arg0: number): void {
        TerrainFS.#field_4481 += 'vec3 _kf;\n';
        TerrainFS.#field_4481 += 'float _kh;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            TerrainFS.#field_4481 += '_kf=_bq[' + var1 + '].xyz-_pk.xyz;\n';
            TerrainFS.#field_4481 += '_kh=clamp(dot(_ku,normalize(_kf)),0.0,1.0);\n';
            TerrainFS.#field_4481 += '_kh*=1.0-clamp(length(_kf)*_bq[' + var1 + '].w,0.0,1.0);\n';
            TerrainFS.#field_4481 += '_kh*=clamp(_bo-' + var1 + '.0, 0.0, 1.0);\n';
            TerrainFS.#field_4481 += '_oy=_oy+_baq(float(_br[' + var1 + ']))*_kh;\n';
        }
    }

    private constructor() {}

    // 822 obf: bootstrap.wv._nc
    static method_214(): string {
        {
            return '';
        }
    }

    // 822 obf: bootstrap.wv._ng
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_127)) {
            var1 += 'varying vec4 _kn;\n';
            if (arg0.isEnabled(EffectType.field_133)) {
                var1 += 'uniform vec4 _ed;\n';
            }
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_133)) {
                var1 += 'float _ks=_rn(gl_FragCoord.xy,_ed.xy);\n';
                var1 += 'if (_ks<_ed.z && (1.0/gl_FragCoord.w)<_ed.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
            }
            var1 += 'gl_FragColor=_kn*0.5+0.5;\n';
            var1 += '}\n';
        } else {
            if (arg0.isEnabled(EffectType.field_140)) {
                var1 += 'varying vec4 _kk;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_120)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.field_124)) {
                var1 += 'varying mat4 _kl;\n';
            }
            if (arg0.isEnabled(EffectType.field_132)) {
                var1 += 'varying vec4 _pj;\n';
            }
            if (arg0.isEnabled(EffectType.field_149)) {
                var1 += class_75.method_221(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.field_126)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _kn;\n';
                var1 += 'varying vec4 _pk;\n';
            }
            if (arg0.isEnabled(EffectType.field_120)) {
                var1 += 'uniform vec3 _k;\n';
                var1 += 'uniform vec3 _m;\n';
                var1 += 'uniform vec3 _n;\n';
                var1 += 'uniform vec3 _p;\n';
                if (arg0.isEnabled(EffectType.field_122)) {
                    var1 += 'uniform vec4 _bq[' + PointLightConstants.field_404 + '];\n';
                    var1 += 'uniform int _br[' + PointLightConstants.field_404 + '];\n';
                    var1 += 'uniform float _bo;\n';
                }
            }
            if (arg0.isEnabled(EffectType.field_124)) {
                var1 += 'uniform sampler2D _t;\n';
                var1 += 'uniform vec3 _v;\n';
                if (arg0.isEnabled(EffectType.field_125)) {
                    var1 += 'uniform sampler2D _x;\n';
                    var1 += 'uniform vec3 _z;\n';
                }
            }
            if (arg0.isEnabled(EffectType.field_126)) {
                var1 += 'uniform sampler2D _bk;\n';
                var1 += 'uniform float _bh;\n';
                var1 += 'uniform mat4 _bi;\n';
                var1 += 'uniform vec4 _bm;\n';
                var1 += 'const mat4 _oj=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_131)) {
                var1 += 'uniform vec4 _cc;\n';
                var1 += 'uniform float _cd;\n';
                var1 += 'uniform float _ce;\n';
            }
            if (arg0.isEnabled(EffectType.field_133)) {
                var1 += 'uniform vec4 _ed;\n';
            }
            var1 += class_33.getSource(arg0);
            var1 += class_13.getSource(arg0);
            if (arg0.isEnabled(EffectType.field_124)) {
                var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_64);
            }
            if (arg0.isEnabled(EffectType.field_126)) {
                var1 += class_73.getSource(arg0);
            }
            if (arg0.isEnabled(EffectType.field_131)) {
                var1 += class_45.getSource(arg0);
            }
            if (arg0.isEnabled(EffectType.field_149)) {
                var1 += class_75.method_223(arg0);
            }
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_133)) {
                var1 += 'float _ks=_rn(gl_FragCoord.xy,_ed.xy);\n';
                var1 += 'if (_ks<_ed.z && (1.0/gl_FragCoord.w)<_ed.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
                var1 += '}\n';
            }
            if (arg0.isEnabled(EffectType.field_124)) {
                if (arg0.isEnabled(EffectType.field_125)) {
                    var1 += 'vec4 _pm=_kl[0];\n';
                    var1 += 'float _pn=step(32768.0,_pm.w);\n';
                    var1 += '_pm.w=_pm.w-_pn*65536.0;\n';
                    var1 += 'vec4 _pp=_vv(_pm,_t,_x,_pn,_v,_z);\n';
                    var1 += 'vec4 _pr=_kl[1];\n';
                    var1 += 'float _pt=step(32768.0,_pr.w);\n';
                    var1 += '_pr.w=_pr.w-_pt*65536.0;\n';
                    var1 += 'vec4 _pv=_vv(_pr,_t,_x,_pt,_v,_z);\n';
                    var1 += 'vec4 _pw=_kl[2];\n';
                    var1 += 'float _py=step(32768.0,_pw.w);\n';
                    var1 += '_pw.w=_pw.w-_py*65536.0;\n';
                    var1 += 'vec4 _qa=_vv(_pw,_t,_x,_py,_v,_z);\n';
                } else {
                    var1 += 'vec4 _pp=_vv(_kl[0],_t,_v);\n';
                    var1 += 'vec4 _pv=_vv(_kl[1],_t,_v);\n';
                    var1 += 'vec4 _qa=_vv(_kl[2],_t,_v);\n';
                }
                var1 += 'vec4 _qc=vec4(_pp*_kl[3].x+_pv*_kl[3].y+_qa*_kl[3].z);\n';
                var1 += 'vec4 _ib=vec4(_qc.rgb*_kk.rgb,_kk.a);\n';
            } else if (arg0.isEnabled(EffectType.field_140)) {
                var1 += 'vec4 _ib=_kk;\n';
            } else if (arg0.isEnabled(EffectType.field_148)) {
                var1 += 'vec4 _ib=vec4(1.0,1.0,1.0,1.0);\n';
            } else if (arg0.isEnabled(EffectType.field_141)) {
                if (arg0.isEnabled(EffectType.field_142)) {
                    var1 += 'vec4 _ib=vec4(0.0,0.0,0.0,1.0);\n';
                } else {
                    var1 += 'vec4 _ib=_vy(gl_FragCoord.z);\n';
                }
            }

            if (arg0.isEnabled(EffectType.field_120)) {
                var1 += 'vec3 _ku=normalize(_kn);\n';
                var1 += 'float _kw=dot(_ku,_m);\n';
                var1 += 'vec3 _oy=_k+_n*clamp(_kw,0.0,1.0)+_p*clamp(_kw,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.field_122)) {
                    if (TerrainFS.#field_4481.length === 0) {
                        TerrainFS.#method_4149(PointLightConstants.field_404);
                    }
                    var1 += TerrainFS.#field_4481;
                }
            } else if (arg0.isEnabled(EffectType.field_119)) {
                var1 += 'vec3 _oy=vec3(1.0,1.0,1.0);\n';
            }

            if (arg0.isEnabled(EffectType.field_126)) {
                var1 += 'float _qd = _jz(_oj*_bi*vec4(_pk.xyz,1.0),_bk,_bh,_bm,_pk.w);\n';
                var1 += '_oy*=_qd;\n';
            }
            if (arg0.isEnabled(EffectType.field_127)) {
                var1 += '_oy*=texture2D(_wi,gl_FragCoord.xy*_wj).x;\n';
            }
            if (arg0.isEnabled(EffectType.field_120) || arg0.isEnabled(EffectType.field_119)) {
                var1 += '_ib=vec4(_ib.rgb*_oy,_ib.a);\n';
            }
            if (arg0.isEnabled(EffectType.field_149)) {
                var1 += '_ib.xyz=_sj(_ib.xyz, _rb, _rc);\n';
            }
            if (arg0.isEnabled(EffectType.field_131)) {
                var1 += '_ib=_zi(_ib,_cc,_ce,_cd);\n';
            }
            if (arg0.isEnabled(EffectType.field_132)) {
                var1 += '_ib=_ib*(1.0-_pj.w)+vec4(_pj.rgb,1.0)*_pj.w;\n';
            }
            var1 += 'gl_FragColor=_ib;\n';
            var1 += '}\n';
        }
        return var1;
    }

    // 822 obf: bootstrap.wv._ni
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_133)) {
            var1.push(ShaderElement.field_317);
        }
        if (arg0.isEnabled(EffectType.field_127)) {
        } else {
            if (arg0.isEnabled(EffectType.field_120)) {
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
            if (arg0.isEnabled(EffectType.field_124)) {
                var1.push(ShaderElement.field_256);
                var1.push(ShaderElement.field_257);
                if (arg0.isEnabled(EffectType.field_125)) {
                    var1.push(ShaderElement.field_258);
                    var1.push(ShaderElement.field_259);
                }
            }
            if (arg0.isEnabled(EffectType.field_126)) {
                var1.push(ShaderElement.field_267);
                var1.push(ShaderElement.field_265);
                var1.push(ShaderElement.field_266);
                var1.push(ShaderElement.field_268);
            }
            if (arg0.isEnabled(EffectType.field_131)) {
                var1.push(ShaderElement.field_280);
                var1.push(ShaderElement.field_281);
                var1.push(ShaderElement.field_282);
            }
        }
        return var1;
    }
}
