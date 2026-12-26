import type { EffectList } from '../../../../effects/EffectList';
import { class_7 } from '../../../../../../unidentified/class_7';
import { class_55 } from '../../../../../../unidentified/class_55';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';

// 854 obf: bootstrap.jh.a
// 854 obf: bootstrap.jh
export class TerrainSimpleFS {
    private constructor() {}

    // 854 obf: bootstrap.jh._nk
    static method_241(): string {
        {
            return '';
        }
    }

    // 854 obf: bootstrap.jh._no
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_322)) {
            var1 += 'varying vec4 _kr;\n';
        }
        if (arg0.isEnabled(EffectType.field_305)) {
            var1 += 'varying vec3 _kv;\n';
        }
        if (arg0.isEnabled(EffectType.field_253)) {
            var1 += 'varying vec4 _kw;\n';
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += 'varying vec4 _kt;\n';
            var1 += 'varying vec4 _wv;\n';
            var1 += 'varying vec4 _wx;\n';
            var1 += 'varying vec3 _wy;\n';
        }
        if (arg0.isEnabled(EffectType.field_315)) {
            var1 += 'varying vec4 _pr;\n';
        }
        if (arg0.isEnabled(EffectType.field_305)) {
            var1 += 'uniform vec3 _l;\n';
            var1 += 'uniform vec3 _n;\n';
            var1 += 'uniform vec3 _o;\n';
            var1 += 'uniform vec3 _q;\n';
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
            var1 += 'uniform vec4 _bl;\n';
            var1 += 'const vec4 _wz=vec4(1.0 / (256.0 * 256.0 * 256.0),1.0 / (256.0 * 256.0),1.0 / 256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_86)) {
            var1 += 'uniform sampler2D _xb;\n';
            var1 += 'uniform vec2 _xd;\n';
        }
        if (arg0.isEnabled(EffectType.field_314)) {
            var1 += 'uniform vec4 _cc;\n';
            var1 += 'uniform float _cd;\n';
            var1 += 'uniform float _cf;\n';
        }
        if (arg0.isEnabled(EffectType.field_96)) {
            var1 += 'uniform vec4 _ei;\n';
        }
        if (arg0.isEnabled(EffectType.field_323)) {
            var1 += 'const vec4 _ws=vec4(256*256*256,256*256,256,1.0);\n';
            var1 += 'const vec4 _wu=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_253)) {
            var1 += class_7.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_314)) {
            var1 += class_55.getSource(arg0);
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
                var1 += 'vec4 _pw=_kt;\n';
                var1 += 'float _py=step(32768.0,_pw.w);\n';
                var1 += '_pw.w=_pw.w-_py*65536.0;\n';
                var1 += 'vec4 _qa=_wn(_pw,_v,_x,_py,_w,_y);\n';
                var1 += 'vec4 _qc=_wv;\n';
                var1 += 'float _qd=step(32768.0,_qc.w);\n';
                var1 += '_qc.w=_qc.w-_qd*65536.0;\n';
                var1 += 'vec4 _qf=_wn(_qc,_v,_x,_qd,_w,_y);\n';
                var1 += 'vec4 _qg=_wx;\n';
                var1 += 'float _qh=step(32768.0,_qg.w);\n';
                var1 += '_qg.w=_qg.w-_qh*65536.0;\n';
                var1 += 'vec4 _qj=_wn(_qg,_v,_x,_qh,_w,_y);\n';
            } else {
                var1 += 'vec4 _qa=_wn(_kt,_v,_w);\n';
                var1 += 'vec4 _qf=_wn(_wv,_v,_w);\n';
                var1 += 'vec4 _qj=_wn(_wx,_v,_w);\n';
            }
            var1 += 'vec4 _ql=vec4(_qa*_wy.x+_qf*_wy.y+_qj*_wy.z);\n';
            var1 += 'vec4 _ik=vec4(_ql.rgb*_kr.rgb,_kr.a);\n';
        } else if (arg0.isEnabled(EffectType.field_322)) {
            var1 += 'vec4 _ik=_kr;\n';
        } else if (arg0.isEnabled(EffectType.field_323)) {
            var1 += 'vec4 _ik=fract(gl_FragCoord.z*_ws);\n';
            var1 += '_ik-=_ik.xxyz*_wu;\n';
        }

        if (arg0.isEnabled(EffectType.field_305)) {
            var1 += 'float _le=max(dot(_kv,_n),0.0);\n';
            var1 += 'vec3 _pf=_l+_o*_le-_q*_le;\n';
        } else if (arg0.isEnabled(EffectType.field_304)) {
            var1 += 'vec3 _pf=vec3(1.0,1.0,1.0);\n';
        }

        if (arg0.isEnabled(EffectType.field_253)) {
            var1 += '_pf*=_kg(_kw,_bk,_bg,_bl,vViewSpaceDepth);\n';
        }
        if (arg0.isEnabled(EffectType.field_86)) {
            var1 += '_pf*=texture2D(_xb,gl_FragCoord.xy*_xd).x;\n';
        }
        if (arg0.isEnabled(EffectType.field_305) || arg0.isEnabled(EffectType.field_304)) {
            var1 += '_ik=vec4(_kv.xzy*0.5+0.5,_ik.a);\n';
        }
        if (arg0.isEnabled(EffectType.field_314)) {
            var1 += '_ik=_baf(_ik,_cc,_cf,_cd);\n';
        }
        if (arg0.isEnabled(EffectType.field_315)) {
            var1 += '_ik=_ik*(1.0-_pr.w)+vec4(_pr.rgb,1.0)*_pr.w;\n';
        }
        var1 += 'gl_FragColor=_ik;\n';
        var1 += '}\n';
        return var1;
    }

    // 854 obf: bootstrap.jh._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_305)) {
            var1.push(ShaderElement.field_108);
            var1.push(ShaderElement.field_109);
            var1.push(ShaderElement.field_110);
            var1.push(ShaderElement.field_111);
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
            var1.push(ShaderElement.field_126);
        }
        if (arg0.isEnabled(EffectType.field_314)) {
            var1.push(ShaderElement.field_138);
            var1.push(ShaderElement.field_139);
            var1.push(ShaderElement.field_140);
        }
        if (arg0.isEnabled(EffectType.field_96)) {
            var1.push(ShaderElement.field_175);
        }
        return var1;
    }
}
