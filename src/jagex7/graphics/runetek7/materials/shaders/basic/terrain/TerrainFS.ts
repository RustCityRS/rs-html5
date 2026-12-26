import type { EffectList } from '../../../../effects/EffectList';
import { class_134 } from '../../../../../../unidentified/class_134';
import { class_110 } from '../../../../../../unidentified/class_110';
import { class_148 } from '../../../../../../unidentified/class_148';
import { class_41 } from '../../../../../../unidentified/class_41';
import { class_94 } from '../../../../../../unidentified/class_94';
import { EffectType } from '../../../../effects/EffectType';
import { PointLightConstants } from '../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 780 obf: bootstrap.bez.b
// 780 obf: bootstrap.bez
export class TerrainFS {
    // 780 obf: bootstrap.bez.c
    static #field_4548 = '';

    // 780 obf: bootstrap.bez.a
    static #method_4160(arg0: number): void {
        TerrainFS.#field_4548 += 'vec3 _kg;\n';
        TerrainFS.#field_4548 += 'float _kh;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            TerrainFS.#field_4548 += '_kg=_bo[' + var1 + '].xyz-_pn.xyz;\n';
            TerrainFS.#field_4548 += '_kh=clamp(dot(_kv,normalize(_kg)),0.0,1.0);\n';
            TerrainFS.#field_4548 += '_kh*=1.0-clamp(length(_kg)*_bo[' + var1 + '].w,0.0,1.0);\n';
            TerrainFS.#field_4548 += '_kh*=clamp(_bn-' + var1 + '.0, 0.0, 1.0);\n';
            TerrainFS.#field_4548 += '_oz=_oz+_bap(float(_bq[' + var1 + ']))*_kh;\n';
        }
    }

    private constructor() {}

    // 780 obf: bootstrap.bez._mp
    static method_135(): string {
        {
            return '';
        }
    }

    // 780 obf: bootstrap.bez._mq
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_291)) {
            var1 += 'varying vec4 _kp;\n';
            if (arg0.isEnabled(EffectType.field_297)) {
                var1 += 'uniform vec4 _ef;\n';
            }
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_297)) {
                var1 += 'float _kt=_rg(gl_FragCoord.xy,_ef.xy);\n';
                var1 += 'if (_kt<_ef.z && (1.0/gl_FragCoord.w)<_ef.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
            }
            var1 += 'gl_FragColor=_kp*0.5+0.5;\n';
            var1 += '}\n';
        } else {
            if (arg0.isEnabled(EffectType.field_304)) {
                var1 += 'varying vec4 _kl;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_284)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.field_288)) {
                var1 += 'varying mat4 _kn;\n';
            }
            if (arg0.isEnabled(EffectType.field_296)) {
                var1 += 'varying vec4 _pl;\n';
            }
            if (arg0.isEnabled(EffectType.field_313)) {
                var1 += class_148.method_161(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.field_290)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _kp;\n';
                var1 += 'varying vec4 _pn;\n';
            }
            if (arg0.isEnabled(EffectType.field_284)) {
                var1 += 'uniform vec3 _n;\n';
                var1 += 'uniform vec3 _p;\n';
                var1 += 'uniform vec3 _q;\n';
                var1 += 'uniform vec3 _s;\n';
                if (arg0.isEnabled(EffectType.field_286)) {
                    var1 += 'uniform vec4 _bo[' + PointLightConstants.field_546 + '];\n';
                    var1 += 'uniform int _bq[' + PointLightConstants.field_546 + '];\n';
                    var1 += 'uniform float _bn;\n';
                }
            }
            if (arg0.isEnabled(EffectType.field_288)) {
                var1 += 'uniform sampler2D _w;\n';
                var1 += 'uniform vec3 _x;\n';
                if (arg0.isEnabled(EffectType.field_289)) {
                    var1 += 'uniform sampler2D _y;\n';
                    var1 += 'uniform vec3 _z;\n';
                }
            }
            if (arg0.isEnabled(EffectType.field_290)) {
                var1 += 'uniform sampler2D _bk;\n';
                var1 += 'uniform float _bh;\n';
                var1 += 'uniform mat4 _bj;\n';
                var1 += 'uniform vec4 _bm;\n';
                var1 += 'const mat4 _ok=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_295)) {
                var1 += 'uniform vec4 _cd;\n';
                var1 += 'uniform float _cf;\n';
                var1 += 'uniform float _cg;\n';
            }
            if (arg0.isEnabled(EffectType.field_297)) {
                var1 += 'uniform vec4 _ef;\n';
            }
            var1 += class_110.getSource(arg0);
            var1 += class_94.getSource(arg0);
            if (arg0.isEnabled(EffectType.field_288)) {
                var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_322);
            }
            if (arg0.isEnabled(EffectType.field_290)) {
                var1 += class_134.getSource(arg0);
            }
            if (arg0.isEnabled(EffectType.field_295)) {
                var1 += class_41.getSource(arg0);
            }
            if (arg0.isEnabled(EffectType.field_313)) {
                var1 += class_148.method_163(arg0);
            }
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_297)) {
                var1 += 'float _kt=_rg(gl_FragCoord.xy,_ef.xy);\n';
                var1 += 'if (_kt<_ef.z && (1.0/gl_FragCoord.w)<_ef.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
                var1 += '}\n';
            }
            if (arg0.isEnabled(EffectType.field_288)) {
                if (arg0.isEnabled(EffectType.field_289)) {
                    var1 += 'vec4 _pr=_kn[0];\n';
                    var1 += 'float _ps=step(32768.0,_pr.w);\n';
                    var1 += '_pr.w=_pr.w-_ps*65536.0;\n';
                    var1 += 'vec4 _pt=_vr(_pr,_w,_y,_ps,_x,_z);\n';
                    var1 += 'vec4 _pv=_kn[1];\n';
                    var1 += 'float _pw=step(32768.0,_pv.w);\n';
                    var1 += '_pv.w=_pv.w-_pw*65536.0;\n';
                    var1 += 'vec4 _py=_vr(_pv,_w,_y,_pw,_x,_z);\n';
                    var1 += 'vec4 _pz=_kn[2];\n';
                    var1 += 'float _qa=step(32768.0,_pz.w);\n';
                    var1 += '_pz.w=_pz.w-_qa*65536.0;\n';
                    var1 += 'vec4 _qb=_vr(_pz,_w,_y,_qa,_x,_z);\n';
                } else {
                    var1 += 'vec4 _pt=_vr(_kn[0],_w,_x);\n';
                    var1 += 'vec4 _py=_vr(_kn[1],_w,_x);\n';
                    var1 += 'vec4 _qb=_vr(_kn[2],_w,_x);\n';
                }
                var1 += 'vec4 _qc=vec4(_pt*_kn[3].x+_py*_kn[3].y+_qb*_kn[3].z);\n';
                var1 += 'vec4 _id=vec4(_qc.rgb*_kl.rgb,_kl.a);\n';
            } else if (arg0.isEnabled(EffectType.field_304)) {
                var1 += 'vec4 _id=_kl;\n';
            } else if (arg0.isEnabled(EffectType.field_312)) {
                var1 += 'vec4 _id=vec4(1.0,1.0,1.0,1.0);\n';
            } else if (arg0.isEnabled(EffectType.field_305)) {
                if (arg0.isEnabled(EffectType.field_306)) {
                    var1 += 'vec4 _id=vec4(0.0,0.0,0.0,1.0);\n';
                } else {
                    var1 += 'vec4 _id=_vv(gl_FragCoord.z);\n';
                }
            }

            if (arg0.isEnabled(EffectType.field_284)) {
                var1 += 'vec3 _kv=normalize(_kp);\n';
                var1 += 'float _kx=dot(_kv,_p);\n';
                var1 += 'vec3 _oz=_n+_q*clamp(_kx,0.0,1.0)+_s*clamp(_kx,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.field_286)) {
                    if (TerrainFS.#field_4548.length === 0) {
                        TerrainFS.#method_4160(PointLightConstants.field_546);
                    }
                    var1 += TerrainFS.#field_4548;
                }
            } else if (arg0.isEnabled(EffectType.field_283)) {
                var1 += 'vec3 _oz=vec3(1.0,1.0,1.0);\n';
            }

            if (arg0.isEnabled(EffectType.field_290)) {
                var1 += 'float _qe = _jz(_ok*_bj*vec4(_pn.xyz,1.0),_bk,_bh,_bm,_pn.w);\n';
                var1 += '_oz*=_qe;\n';
            }
            if (arg0.isEnabled(EffectType.field_291)) {
                var1 += '_oz*=texture2D(_wh,gl_FragCoord.xy*_wi).x;\n';
            }
            if (arg0.isEnabled(EffectType.field_284) || arg0.isEnabled(EffectType.field_283)) {
                var1 += '_id=vec4(_id.rgb*_oz,_id.a);\n';
            }
            if (arg0.isEnabled(EffectType.field_313)) {
                var1 += '_id.xyz=_se(_id.xyz, _qx, _qy);\n';
            }
            if (arg0.isEnabled(EffectType.field_295)) {
                var1 += '_id=_zi(_id,_cd,_cg,_cf);\n';
            }
            if (arg0.isEnabled(EffectType.field_296)) {
                var1 += '_id=_id*(1.0-_pl.w)+vec4(_pl.rgb,1.0)*_pl.w;\n';
            }
            var1 += 'gl_FragColor=_id;\n';
            var1 += '}\n';
        }
        return var1;
    }

    // 780 obf: bootstrap.bez._mu
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_297)) {
            var1.push(ShaderElement.field_137);
        }
        if (arg0.isEnabled(EffectType.field_291)) {
        } else {
            if (arg0.isEnabled(EffectType.field_284)) {
                var1.push(ShaderElement.field_70);
                var1.push(ShaderElement.field_71);
                var1.push(ShaderElement.field_72);
                var1.push(ShaderElement.field_73);
                if (arg0.isEnabled(EffectType.field_286)) {
                    var1.push(ShaderElement.field_90);
                    var1.push(ShaderElement.field_91);
                    var1.push(ShaderElement.field_89);
                }
            }
            if (arg0.isEnabled(EffectType.field_288)) {
                var1.push(ShaderElement.field_76);
                var1.push(ShaderElement.field_77);
                if (arg0.isEnabled(EffectType.field_289)) {
                    var1.push(ShaderElement.field_78);
                    var1.push(ShaderElement.field_79);
                }
            }
            if (arg0.isEnabled(EffectType.field_290)) {
                var1.push(ShaderElement.field_87);
                var1.push(ShaderElement.field_85);
                var1.push(ShaderElement.field_86);
                var1.push(ShaderElement.field_88);
            }
            if (arg0.isEnabled(EffectType.field_295)) {
                var1.push(ShaderElement.field_100);
                var1.push(ShaderElement.field_101);
                var1.push(ShaderElement.field_102);
            }
        }
        return var1;
    }
}
