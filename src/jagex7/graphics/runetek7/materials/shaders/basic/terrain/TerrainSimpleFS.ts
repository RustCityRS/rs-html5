import type { EffectList } from '../../../../effects/EffectList';
import { class_91 } from '../../../../../../unidentified/class_91';
import { class_119 } from '../../../../../../unidentified/class_119';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';

// 783 obf: bootstrap.uy.a
// 783 obf: bootstrap.uy
export class TerrainSimpleFS {
    private constructor() {}

    // 783 obf: bootstrap.uy._mw
    static method_201(): string {
        {
            return '';
        }
    }

    // 783 obf: bootstrap.uy._mz
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_413)) {
            var1 += 'varying vec4 _ku;\n';
        }
        if (arg0.isEnabled(EffectType.field_396)) {
            var1 += 'varying vec3 _kw;\n';
        }
        if (arg0.isEnabled(EffectType.field_151)) {
            var1 += 'varying vec4 _ky;\n';
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += 'varying vec4 _kv;\n';
            var1 += 'varying vec4 _wn;\n';
            var1 += 'varying vec4 _wo;\n';
            var1 += 'varying vec3 _wq;\n';
        }
        if (arg0.isEnabled(EffectType.field_406)) {
            var1 += 'varying vec4 _pr;\n';
        }
        if (arg0.isEnabled(EffectType.field_396)) {
            var1 += 'uniform vec3 _p;\n';
            var1 += 'uniform vec3 _q;\n';
            var1 += 'uniform vec3 _s;\n';
            var1 += 'uniform vec3 _u;\n';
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
            var1 += 'uniform vec4 _br;\n';
            var1 += 'const vec4 _wr=vec4(1.0 / (256.0 * 256.0 * 256.0),1.0 / (256.0 * 256.0),1.0 / 256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_369)) {
            var1 += 'uniform sampler2D _wt;\n';
            var1 += 'uniform vec2 _wv;\n';
        }
        if (arg0.isEnabled(EffectType.field_405)) {
            var1 += 'uniform vec4 _ci;\n';
            var1 += 'uniform float _cj;\n';
            var1 += 'uniform float _ck;\n';
        }
        if (arg0.isEnabled(EffectType.field_378)) {
            var1 += 'uniform vec4 _em;\n';
        }
        if (arg0.isEnabled(EffectType.field_414)) {
            var1 += 'const vec4 _wl=vec4(256*256*256,256*256,256,1.0);\n';
            var1 += 'const vec4 _wm=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_151)) {
            var1 += class_91.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_405)) {
            var1 += class_119.getSource(arg0);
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
                var1 += 'vec4 _pv=_kv;\n';
                var1 += 'float _px=step(32768.0,_pv.w);\n';
                var1 += '_pv.w=_pv.w-_px*65536.0;\n';
                var1 += 'vec4 _py=_wf(_pv,_y,_ba,_px,_z,_bc);\n';
                var1 += 'vec4 _pz=_wn;\n';
                var1 += 'float _qb=step(32768.0,_pz.w);\n';
                var1 += '_pz.w=_pz.w-_qb*65536.0;\n';
                var1 += 'vec4 _qd=_wf(_pz,_y,_ba,_qb,_z,_bc);\n';
                var1 += 'vec4 _qf=_wo;\n';
                var1 += 'float _qh=step(32768.0,_qf.w);\n';
                var1 += '_qf.w=_qf.w-_qh*65536.0;\n';
                var1 += 'vec4 _qi=_wf(_qf,_y,_ba,_qh,_z,_bc);\n';
            } else {
                var1 += 'vec4 _py=_wf(_kv,_y,_z);\n';
                var1 += 'vec4 _qd=_wf(_wn,_y,_z);\n';
                var1 += 'vec4 _qi=_wf(_wo,_y,_z);\n';
            }
            var1 += 'vec4 _qj=vec4(_py*_wq.x+_qd*_wq.y+_qi*_wq.z);\n';
            var1 += 'vec4 _il=vec4(_qj.rgb*_ku.rgb,_ku.a);\n';
        } else if (arg0.isEnabled(EffectType.field_413)) {
            var1 += 'vec4 _il=_ku;\n';
        } else if (arg0.isEnabled(EffectType.field_414)) {
            var1 += 'vec4 _il=fract(gl_FragCoord.z*_wl);\n';
            var1 += '_il-=_il.xxyz*_wm;\n';
        }

        if (arg0.isEnabled(EffectType.field_396)) {
            var1 += 'float _lh=max(dot(_kw,_q),0.0);\n';
            var1 += 'vec3 _pg=_p+_s*_lh-_u*_lh;\n';
        } else if (arg0.isEnabled(EffectType.field_395)) {
            var1 += 'vec3 _pg=vec3(1.0,1.0,1.0);\n';
        }

        if (arg0.isEnabled(EffectType.field_151)) {
            var1 += '_pg*=_kh(_ky,_bp,_bm,_br,vViewSpaceDepth);\n';
        }
        if (arg0.isEnabled(EffectType.field_369)) {
            var1 += '_pg*=texture2D(_wt,gl_FragCoord.xy*_wv).x;\n';
        }
        if (arg0.isEnabled(EffectType.field_396) || arg0.isEnabled(EffectType.field_395)) {
            var1 += '_il=vec4(_kw.xzy*0.5+0.5,_il.a);\n';
        }
        if (arg0.isEnabled(EffectType.field_405)) {
            var1 += '_il=_zx(_il,_ci,_ck,_cj);\n';
        }
        if (arg0.isEnabled(EffectType.field_406)) {
            var1 += '_il=_il*(1.0-_pr.w)+vec4(_pr.rgb,1.0)*_pr.w;\n';
        }
        var1 += 'gl_FragColor=_il;\n';
        var1 += '}\n';
        return var1;
    }

    // 783 obf: bootstrap.uy._nf
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_396)) {
            var1.push(ShaderElement.field_236);
            var1.push(ShaderElement.field_237);
            var1.push(ShaderElement.field_238);
            var1.push(ShaderElement.field_239);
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
            var1.push(ShaderElement.field_254);
        }
        if (arg0.isEnabled(EffectType.field_405)) {
            var1.push(ShaderElement.field_266);
            var1.push(ShaderElement.field_267);
            var1.push(ShaderElement.field_268);
        }
        if (arg0.isEnabled(EffectType.field_378)) {
            var1.push(ShaderElement.field_303);
        }
        return var1;
    }
}
