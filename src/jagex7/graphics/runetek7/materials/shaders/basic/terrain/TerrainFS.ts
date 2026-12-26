import type { EffectList } from '../../../../effects/EffectList';
import { class_79 } from '../../../../../../unidentified/class_79';
import { class_2 } from '../../../../../../unidentified/class_2';
import { class_114 } from '../../../../../../unidentified/class_114';
import { class_19 } from '../../../../../../unidentified/class_19';
import { class_43 } from '../../../../../../unidentified/class_43';
import { EffectType } from '../../../../effects/EffectType';
import { PointLightConstants } from '../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 831 obf: bootstrap.cn.b
// 831 obf: bootstrap.cn
export class TerrainFS {
    // 831 obf: bootstrap.cn.c
    static #field_4664 = '';

    // 831 obf: bootstrap.cn.a
    static #method_4281(arg0: number): void {
        TerrainFS.#field_4664 += 'vec3 _kz;\n';
        TerrainFS.#field_4664 += 'float _lb;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            TerrainFS.#field_4664 += '_kz=_bp[' + var1 + '].xyz-_qf.xyz;\n';
            TerrainFS.#field_4664 += '_lb=clamp(dot(_lm,normalize(_kz)),0.0,1.0);\n';
            TerrainFS.#field_4664 += '_lb*=1.0-clamp(length(_kz)*_bp[' + var1 + '].w,0.0,1.0);\n';
            TerrainFS.#field_4664 += '_lb*=clamp(_bn-' + var1 + '.0, 0.0, 1.0);\n';
            TerrainFS.#field_4664 += '_pr=_pr+_bbp(float(_bq[' + var1 + ']))*_lb;\n';
        }
    }

    private constructor() {}

    // 831 obf: bootstrap.cn._nj
    static method_347(): string {
        {
            return '';
        }
    }

    // 831 obf: bootstrap.cn._nv
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_644)) {
            var1 += 'varying vec4 _lg;\n';
            if (arg0.isEnabled(EffectType.field_654)) {
                var1 += 'uniform vec4 _en;\n';
            }
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_654)) {
                var1 += 'float _lk=_ry(gl_FragCoord.xy,_en.xy);\n';
                var1 += 'if (_lk<_en.z && (1.0/gl_FragCoord.w)<_en.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
            }
            var1 += 'gl_FragColor=_lg*0.5+0.5;\n';
            var1 += '}\n';
        } else {
            if (arg0.isEnabled(EffectType.field_680)) {
                var1 += 'varying vec4 _le;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_662)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.field_666)) {
                var1 += 'varying mat4 _lf;\n';
            }
            if (arg0.isEnabled(EffectType.field_673)) {
                var1 += 'varying vec4 _qe;\n';
            }
            if (arg0.isEnabled(EffectType.field_658)) {
                var1 += class_2.method_342(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.field_668)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _lg;\n';
                var1 += 'varying vec4 _qf;\n';
            }
            if (arg0.isEnabled(EffectType.field_662)) {
                var1 += 'uniform vec3 _m;\n';
                var1 += 'uniform vec3 _o;\n';
                var1 += 'uniform vec3 _p;\n';
                var1 += 'uniform vec3 _q;\n';
                if (arg0.isEnabled(EffectType.field_664)) {
                    var1 += 'uniform vec4 _bp[' + PointLightConstants.field_932 + '];\n';
                    var1 += 'uniform int _bq[' + PointLightConstants.field_932 + '];\n';
                    var1 += 'uniform float _bn;\n';
                }
            }
            if (arg0.isEnabled(EffectType.field_666)) {
                var1 += 'uniform sampler2D _w;\n';
                var1 += 'uniform vec3 _y;\n';
                if (arg0.isEnabled(EffectType.field_667)) {
                    var1 += 'uniform sampler2D _z;\n';
                    var1 += 'uniform vec3 _ba;\n';
                }
            }
            if (arg0.isEnabled(EffectType.field_668)) {
                var1 += 'uniform sampler2D _bl;\n';
                var1 += 'uniform float _bi;\n';
                var1 += 'uniform mat4 _bk;\n';
                var1 += 'uniform vec4 _bm;\n';
                var1 += 'const mat4 _pa=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_672)) {
                var1 += 'uniform vec4 _ch;\n';
                var1 += 'uniform float _ci;\n';
                var1 += 'uniform float _cj;\n';
            }
            if (arg0.isEnabled(EffectType.field_654)) {
                var1 += 'uniform vec4 _en;\n';
            }
            var1 += class_114.getSource(arg0);
            var1 += class_19.getSource(arg0);
            if (arg0.isEnabled(EffectType.field_666)) {
                var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_930);
            }
            if (arg0.isEnabled(EffectType.field_668)) {
                var1 += class_79.getSource(arg0);
            }
            if (arg0.isEnabled(EffectType.field_672)) {
                var1 += class_43.getSource(arg0);
            }
            if (arg0.isEnabled(EffectType.field_658)) {
                var1 += class_2.method_344(arg0);
            }
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_654)) {
                var1 += 'float _lk=_ry(gl_FragCoord.xy,_en.xy);\n';
                var1 += 'if (_lk<_en.z && (1.0/gl_FragCoord.w)<_en.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
                var1 += '}\n';
            }
            if (arg0.isEnabled(EffectType.field_666)) {
                if (arg0.isEnabled(EffectType.field_667)) {
                    var1 += 'vec4 _qi=_lf[0];\n';
                    var1 += 'float _qj=step(32768.0,_qi.w);\n';
                    var1 += '_qi.w=_qi.w-_qj*65536.0;\n';
                    var1 += 'vec4 _ql=_wm(_qi,_w,_z,_qj,_y,_ba);\n';
                    var1 += 'vec4 _qm=_lf[1];\n';
                    var1 += 'float _qn=step(32768.0,_qm.w);\n';
                    var1 += '_qm.w=_qm.w-_qn*65536.0;\n';
                    var1 += 'vec4 _qo=_wm(_qm,_w,_z,_qn,_y,_ba);\n';
                    var1 += 'vec4 _qp=_lf[2];\n';
                    var1 += 'float _qq=step(32768.0,_qp.w);\n';
                    var1 += '_qp.w=_qp.w-_qq*65536.0;\n';
                    var1 += 'vec4 _qs=_wm(_qp,_w,_z,_qq,_y,_ba);\n';
                } else {
                    var1 += 'vec4 _ql=_wm(_lf[0],_w,_y);\n';
                    var1 += 'vec4 _qo=_wm(_lf[1],_w,_y);\n';
                    var1 += 'vec4 _qs=_wm(_lf[2],_w,_y);\n';
                }
                var1 += 'vec4 _qu=vec4(_ql*_lf[3].x+_qo*_lf[3].y+_qs*_lf[3].z);\n';
                var1 += 'vec4 _iv=vec4(_qu.rgb*_le.rgb,_le.a);\n';
            } else if (arg0.isEnabled(EffectType.field_680)) {
                var1 += 'vec4 _iv=_le;\n';
            } else if (arg0.isEnabled(EffectType.field_657)) {
                var1 += 'vec4 _iv=vec4(1.0,1.0,1.0,1.0);\n';
            } else if (arg0.isEnabled(EffectType.field_681)) {
                if (arg0.isEnabled(EffectType.field_682)) {
                    var1 += 'vec4 _iv=vec4(0.0,0.0,0.0,1.0);\n';
                } else {
                    var1 += 'vec4 _iv=_wp(gl_FragCoord.z);\n';
                }
            }

            if (arg0.isEnabled(EffectType.field_662)) {
                var1 += 'vec3 _lm=normalize(_lg);\n';
                var1 += 'float _ln=dot(_lm,_o);\n';
                var1 += 'vec3 _pr=_m+_p*clamp(_ln,0.0,1.0)+_q*clamp(_ln,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.field_664)) {
                    if (TerrainFS.#field_4664.length === 0) {
                        TerrainFS.#method_4281(PointLightConstants.field_932);
                    }
                    var1 += TerrainFS.#field_4664;
                }
            } else if (arg0.isEnabled(EffectType.field_661)) {
                var1 += 'vec3 _pr=vec3(1.0,1.0,1.0);\n';
            }

            if (arg0.isEnabled(EffectType.field_668)) {
                var1 += 'float _qv = _kr(_pa*_bk*vec4(_qf.xyz,1.0),_bl,_bi,_bm,_qf.w);\n';
                var1 += '_pr*=_qv;\n';
            }
            if (arg0.isEnabled(EffectType.field_644)) {
                var1 += '_pr*=texture2D(_xb,gl_FragCoord.xy*_xd).x;\n';
            }
            if (arg0.isEnabled(EffectType.field_662) || arg0.isEnabled(EffectType.field_661)) {
                var1 += '_iv=vec4(_iv.rgb*_pr,_iv.a);\n';
            }
            if (arg0.isEnabled(EffectType.field_658)) {
                var1 += '_iv.xyz=_tc(_iv.xyz, _rp, _rr);\n';
            }
            if (arg0.isEnabled(EffectType.field_672)) {
                var1 += '_iv=_bai(_iv,_ch,_cj,_ci);\n';
            }
            if (arg0.isEnabled(EffectType.field_673)) {
                var1 += '_iv=_iv*(1.0-_qe.w)+vec4(_qe.rgb,1.0)*_qe.w;\n';
            }
            var1 += 'gl_FragColor=_iv;\n';
            var1 += '}\n';
        }
        return var1;
    }

    // 831 obf: bootstrap.cn._oa
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_654)) {
            var1.push(ShaderElement.field_782);
        }
        if (arg0.isEnabled(EffectType.field_644)) {
        } else {
            if (arg0.isEnabled(EffectType.field_662)) {
                var1.push(ShaderElement.field_715);
                var1.push(ShaderElement.field_716);
                var1.push(ShaderElement.field_717);
                var1.push(ShaderElement.field_718);
                if (arg0.isEnabled(EffectType.field_664)) {
                    var1.push(ShaderElement.field_735);
                    var1.push(ShaderElement.field_736);
                    var1.push(ShaderElement.field_734);
                }
            }
            if (arg0.isEnabled(EffectType.field_666)) {
                var1.push(ShaderElement.field_721);
                var1.push(ShaderElement.field_722);
                if (arg0.isEnabled(EffectType.field_667)) {
                    var1.push(ShaderElement.field_723);
                    var1.push(ShaderElement.field_724);
                }
            }
            if (arg0.isEnabled(EffectType.field_668)) {
                var1.push(ShaderElement.field_732);
                var1.push(ShaderElement.field_730);
                var1.push(ShaderElement.field_731);
                var1.push(ShaderElement.field_733);
            }
            if (arg0.isEnabled(EffectType.field_672)) {
                var1.push(ShaderElement.field_745);
                var1.push(ShaderElement.field_746);
                var1.push(ShaderElement.field_747);
            }
        }
        return var1;
    }
}
