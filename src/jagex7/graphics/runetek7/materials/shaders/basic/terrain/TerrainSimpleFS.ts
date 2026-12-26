import type { EffectList } from '../../../../effects/EffectList';
import { class_45 } from '../../../../../../unidentified/class_45';
import { class_73 } from '../../../../../../unidentified/class_73';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';

// 822 obf: bootstrap.us.a
// 822 obf: bootstrap.us
export class TerrainSimpleFS {
    private constructor() {}

    // 822 obf: bootstrap.us._nc
    static method_214(): string {
        {
            return '';
        }
    }

    // 822 obf: bootstrap.us._ng
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_140)) {
            var1 += 'varying vec4 _kk;\n';
        }
        if (arg0.isEnabled(EffectType.field_120)) {
            var1 += 'varying vec3 _kn;\n';
        }
        if (arg0.isEnabled(EffectType.field_126)) {
            var1 += 'varying vec4 _ko;\n';
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += 'varying vec4 _kl;\n';
            var1 += 'varying vec4 _wd;\n';
            var1 += 'varying vec4 _we;\n';
            var1 += 'varying vec3 _wg;\n';
        }
        if (arg0.isEnabled(EffectType.field_132)) {
            var1 += 'varying vec4 _pj;\n';
        }
        if (arg0.isEnabled(EffectType.field_120)) {
            var1 += 'uniform vec3 _k;\n';
            var1 += 'uniform vec3 _m;\n';
            var1 += 'uniform vec3 _n;\n';
            var1 += 'uniform vec3 _p;\n';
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
            var1 += 'uniform vec4 _bm;\n';
            var1 += 'const vec4 _wh=vec4(1.0 / (256.0 * 256.0 * 256.0),1.0 / (256.0 * 256.0),1.0 / 256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_127)) {
            var1 += 'uniform sampler2D _wi;\n';
            var1 += 'uniform vec2 _wj;\n';
        }
        if (arg0.isEnabled(EffectType.field_131)) {
            var1 += 'uniform vec4 _cc;\n';
            var1 += 'uniform float _cd;\n';
            var1 += 'uniform float _ce;\n';
        }
        if (arg0.isEnabled(EffectType.field_133)) {
            var1 += 'uniform vec4 _ed;\n';
        }
        if (arg0.isEnabled(EffectType.field_141)) {
            var1 += 'const vec4 _vz=vec4(256*256*256,256*256,256,1.0);\n';
            var1 += 'const vec4 _wb=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_126)) {
            var1 += class_73.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_131)) {
            var1 += class_45.getSource(arg0);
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
                var1 += 'vec4 _pm=_kl;\n';
                var1 += 'float _pn=step(32768.0,_pm.w);\n';
                var1 += '_pm.w=_pm.w-_pn*65536.0;\n';
                var1 += 'vec4 _pp=_vv(_pm,_t,_x,_pn,_v,_z);\n';
                var1 += 'vec4 _pr=_wd;\n';
                var1 += 'float _pt=step(32768.0,_pr.w);\n';
                var1 += '_pr.w=_pr.w-_pt*65536.0;\n';
                var1 += 'vec4 _pv=_vv(_pr,_t,_x,_pt,_v,_z);\n';
                var1 += 'vec4 _pw=_we;\n';
                var1 += 'float _py=step(32768.0,_pw.w);\n';
                var1 += '_pw.w=_pw.w-_py*65536.0;\n';
                var1 += 'vec4 _qa=_vv(_pw,_t,_x,_py,_v,_z);\n';
            } else {
                var1 += 'vec4 _pp=_vv(_kl,_t,_v);\n';
                var1 += 'vec4 _pv=_vv(_wd,_t,_v);\n';
                var1 += 'vec4 _qa=_vv(_we,_t,_v);\n';
            }
            var1 += 'vec4 _qc=vec4(_pp*_wg.x+_pv*_wg.y+_qa*_wg.z);\n';
            var1 += 'vec4 _ib=vec4(_qc.rgb*_kk.rgb,_kk.a);\n';
        } else if (arg0.isEnabled(EffectType.field_140)) {
            var1 += 'vec4 _ib=_kk;\n';
        } else if (arg0.isEnabled(EffectType.field_141)) {
            var1 += 'vec4 _ib=fract(gl_FragCoord.z*_vz);\n';
            var1 += '_ib-=_ib.xxyz*_wb;\n';
        }

        if (arg0.isEnabled(EffectType.field_120)) {
            var1 += 'float _kw=max(dot(_kn,_m),0.0);\n';
            var1 += 'vec3 _oy=_k+_n*_kw-_p*_kw;\n';
        } else if (arg0.isEnabled(EffectType.field_119)) {
            var1 += 'vec3 _oy=vec3(1.0,1.0,1.0);\n';
        }

        if (arg0.isEnabled(EffectType.field_126)) {
            var1 += '_oy*=_jz(_ko,_bk,_bh,_bm,vViewSpaceDepth);\n';
        }
        if (arg0.isEnabled(EffectType.field_127)) {
            var1 += '_oy*=texture2D(_wi,gl_FragCoord.xy*_wj).x;\n';
        }
        if (arg0.isEnabled(EffectType.field_120) || arg0.isEnabled(EffectType.field_119)) {
            var1 += '_ib=vec4(_kn.xzy*0.5+0.5,_ib.a);\n';
        }
        if (arg0.isEnabled(EffectType.field_131)) {
            var1 += '_ib=_zi(_ib,_cc,_ce,_cd);\n';
        }
        if (arg0.isEnabled(EffectType.field_132)) {
            var1 += '_ib=_ib*(1.0-_pj.w)+vec4(_pj.rgb,1.0)*_pj.w;\n';
        }
        var1 += 'gl_FragColor=_ib;\n';
        var1 += '}\n';
        return var1;
    }

    // 822 obf: bootstrap.us._ni
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_120)) {
            var1.push(ShaderElement.field_250);
            var1.push(ShaderElement.field_251);
            var1.push(ShaderElement.field_252);
            var1.push(ShaderElement.field_253);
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
            var1.push(ShaderElement.field_268);
        }
        if (arg0.isEnabled(EffectType.field_131)) {
            var1.push(ShaderElement.field_280);
            var1.push(ShaderElement.field_281);
            var1.push(ShaderElement.field_282);
        }
        if (arg0.isEnabled(EffectType.field_133)) {
            var1.push(ShaderElement.field_317);
        }
        return var1;
    }
}
