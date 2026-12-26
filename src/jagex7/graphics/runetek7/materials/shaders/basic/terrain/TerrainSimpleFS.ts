import type { EffectList } from '../../../../effects/EffectList';
import { class_19 } from '../../../../../../unidentified/class_19';
import { class_25 } from '../../../../../../unidentified/class_25';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';

// 855 obf: bootstrap.oq.a
// 855 obf: bootstrap.oq
export class TerrainSimpleFS {
    private constructor() {}

    // 855 obf: bootstrap.oq._ni
    static method_357(): string {
        {
            return '';
        }
    }

    // 855 obf: bootstrap.oq._nk
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_641)) {
            var1 += 'varying vec4 _kz;\n';
        }
        if (arg0.isEnabled(EffectType.field_622)) {
            var1 += 'varying vec3 _lc;\n';
        }
        if (arg0.isEnabled(EffectType.field_103)) {
            var1 += 'varying vec4 _ld;\n';
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += 'varying vec4 _la;\n';
            var1 += 'varying vec4 _wr;\n';
            var1 += 'varying vec4 _wt;\n';
            var1 += 'varying vec3 _wv;\n';
        }
        if (arg0.isEnabled(EffectType.field_633)) {
            var1 += 'varying vec4 _ps;\n';
        }
        if (arg0.isEnabled(EffectType.field_622)) {
            var1 += 'uniform vec3 _m;\n';
            var1 += 'uniform vec3 _n;\n';
            var1 += 'uniform vec3 _o;\n';
            var1 += 'uniform vec3 _q;\n';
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
            var1 += 'uniform vec4 _bm;\n';
            var1 += 'const vec4 _ww=vec4(1.0 / (256.0 * 256.0 * 256.0),1.0 / (256.0 * 256.0),1.0 / 256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_628)) {
            var1 += 'uniform sampler2D _wy;\n';
            var1 += 'uniform vec2 _wz;\n';
        }
        if (arg0.isEnabled(EffectType.field_632)) {
            var1 += 'uniform vec4 _ch;\n';
            var1 += 'uniform float _ci;\n';
            var1 += 'uniform float _ck;\n';
        }
        if (arg0.isEnabled(EffectType.field_634)) {
            var1 += 'uniform vec4 _eq;\n';
        }
        if (arg0.isEnabled(EffectType.field_642)) {
            var1 += 'const vec4 _wp=vec4(256*256*256,256*256,256,1.0);\n';
            var1 += 'const vec4 _wq=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_103)) {
            var1 += class_25.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_632)) {
            var1 += class_19.getSource(arg0);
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
                var1 += 'vec4 _pw=_la;\n';
                var1 += 'float _py=step(32768.0,_pw.w);\n';
                var1 += '_pw.w=_pw.w-_py*65536.0;\n';
                var1 += 'vec4 _pz=_wk(_pw,_u,_w,_py,_v,_x);\n';
                var1 += 'vec4 _qb=_wr;\n';
                var1 += 'float _qc=step(32768.0,_qb.w);\n';
                var1 += '_qb.w=_qb.w-_qc*65536.0;\n';
                var1 += 'vec4 _qd=_wk(_qb,_u,_w,_qc,_v,_x);\n';
                var1 += 'vec4 _qf=_wt;\n';
                var1 += 'float _qg=step(32768.0,_qf.w);\n';
                var1 += '_qf.w=_qf.w-_qg*65536.0;\n';
                var1 += 'vec4 _qi=_wk(_qf,_u,_w,_qg,_v,_x);\n';
            } else {
                var1 += 'vec4 _pz=_wk(_la,_u,_v);\n';
                var1 += 'vec4 _qd=_wk(_wr,_u,_v);\n';
                var1 += 'vec4 _qi=_wk(_wt,_u,_v);\n';
            }
            var1 += 'vec4 _qj=vec4(_pz*_wv.x+_qd*_wv.y+_qi*_wv.z);\n';
            var1 += 'vec4 _ip=vec4(_qj.rgb*_kz.rgb,_kz.a);\n';
        } else if (arg0.isEnabled(EffectType.field_641)) {
            var1 += 'vec4 _ip=_kz;\n';
        } else if (arg0.isEnabled(EffectType.field_642)) {
            var1 += 'vec4 _ip=fract(gl_FragCoord.z*_wp);\n';
            var1 += '_ip-=_ip.xxyz*_wq;\n';
        }

        if (arg0.isEnabled(EffectType.field_622)) {
            var1 += 'float _li=max(dot(_lc,_n),0.0);\n';
            var1 += 'vec3 _ph=_m+_o*_li-_q*_li;\n';
        } else if (arg0.isEnabled(EffectType.field_621)) {
            var1 += 'vec3 _ph=vec3(1.0,1.0,1.0);\n';
        }

        if (arg0.isEnabled(EffectType.field_103)) {
            var1 += '_ph*=_km(_ld,_bl,_bh,_bm,vViewSpaceDepth);\n';
        }
        if (arg0.isEnabled(EffectType.field_628)) {
            var1 += '_ph*=texture2D(_wy,gl_FragCoord.xy*_wz).x;\n';
        }
        if (arg0.isEnabled(EffectType.field_622) || arg0.isEnabled(EffectType.field_621)) {
            var1 += '_ip=vec4(_lc.xzy*0.5+0.5,_ip.a);\n';
        }
        if (arg0.isEnabled(EffectType.field_632)) {
            var1 += '_ip=_zx(_ip,_ch,_ck,_ci);\n';
        }
        if (arg0.isEnabled(EffectType.field_633)) {
            var1 += '_ip=_ip*(1.0-_ps.w)+vec4(_ps.rgb,1.0)*_ps.w;\n';
        }
        var1 += 'gl_FragColor=_ip;\n';
        var1 += '}\n';
        return var1;
    }

    // 855 obf: bootstrap.oq._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_622)) {
            var1.push(ShaderElement.field_178);
            var1.push(ShaderElement.field_179);
            var1.push(ShaderElement.field_180);
            var1.push(ShaderElement.field_181);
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
            var1.push(ShaderElement.field_196);
        }
        if (arg0.isEnabled(EffectType.field_632)) {
            var1.push(ShaderElement.field_208);
            var1.push(ShaderElement.field_209);
            var1.push(ShaderElement.field_210);
        }
        if (arg0.isEnabled(EffectType.field_634)) {
            var1.push(ShaderElement.field_245);
        }
        return var1;
    }
}
