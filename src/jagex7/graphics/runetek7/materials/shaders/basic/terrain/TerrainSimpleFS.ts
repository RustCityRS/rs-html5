import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { DistanceFog } from '../../shared/DistanceFog';
import { ShadowMapFiltering } from '../../shared/ShadowMapFiltering';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';

// 858 obf: bootstrap.by.a
// 858 obf: bootstrap.by
export class TerrainSimpleFS {
    private constructor() {}

    // 858 obf: bootstrap.by._mz
    static method_86(): string {
        {
            return '';
        }
    }

    // 858 obf: bootstrap.by._nc
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_217)) {
            var1 += 'varying vec4 _la;\n';
        }
        if (arg0.isEnabled(EffectType.field_207)) {
            var1 += 'varying vec3 _lc;\n';
        }
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'varying vec4 _le;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec4 _lb;\n';
            var1 += 'varying vec4 _wj;\n';
            var1 += 'varying vec4 _wl;\n';
            var1 += 'varying vec3 _wn;\n';
        }
        if (arg0.isEnabled(EffectType.field_210)) {
            var1 += 'varying vec4 _pv;\n';
        }
        if (arg0.isEnabled(EffectType.field_207)) {
            var1 += 'uniform vec3 _m;\n';
            var1 += 'uniform vec3 _o;\n';
            var1 += 'uniform vec3 _p;\n';
            var1 += 'uniform vec3 _r;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _y;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'uniform sampler2D _z;\n';
                var1 += 'uniform vec3 _ba;\n';
            }
        }
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'uniform sampler2D _bp;\n';
            var1 += 'uniform float _bm;\n';
            var1 += 'uniform vec4 _bq;\n';
            var1 += 'const vec4 _wp=vec4(1.0 / (256.0 * 256.0 * 256.0),1.0 / (256.0 * 256.0),1.0 / 256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_209)) {
            var1 += 'uniform sampler2D _wr;\n';
            var1 += 'uniform vec2 _ws;\n';
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += 'uniform vec4 _cj;\n';
            var1 += 'uniform float _cl;\n';
            var1 += 'uniform float _cn;\n';
        }
        if (arg0.isEnabled(EffectType.field_211)) {
            var1 += 'uniform vec4 _eu;\n';
        }
        if (arg0.isEnabled(EffectType.field_218)) {
            var1 += 'const vec4 _wg=vec4(256*256*256,256*256,256,1.0);\n';
            var1 += 'const vec4 _wh=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += ShadowMapFiltering.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += DistanceFog.getSource(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_211)) {
            var1 += 'float _li=_rt(gl_FragCoord.xy,_eu.xy);\n';
            var1 += 'if (_li<_eu.z && (1.0/gl_FragCoord.w)<_eu.w) {\n';
            var1 += '   discard;\n';
            var1 += '   return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'vec4 _pz=_lb;\n';
                var1 += 'float _qb=step(32768.0,_pz.w);\n';
                var1 += '_pz.w=_pz.w-_qb*65536.0;\n';
                var1 += 'vec4 _qc=_wc(_pz,_w,_z,_qb,_y,_ba);\n';
                var1 += 'vec4 _qe=_wj;\n';
                var1 += 'float _qf=step(32768.0,_qe.w);\n';
                var1 += '_qe.w=_qe.w-_qf*65536.0;\n';
                var1 += 'vec4 _qg=_wc(_qe,_w,_z,_qf,_y,_ba);\n';
                var1 += 'vec4 _qi=_wl;\n';
                var1 += 'float _qj=step(32768.0,_qi.w);\n';
                var1 += '_qi.w=_qi.w-_qj*65536.0;\n';
                var1 += 'vec4 _ql=_wc(_qi,_w,_z,_qj,_y,_ba);\n';
            } else {
                var1 += 'vec4 _qc=_wc(_lb,_w,_y);\n';
                var1 += 'vec4 _qg=_wc(_wj,_w,_y);\n';
                var1 += 'vec4 _ql=_wc(_wl,_w,_y);\n';
            }
            var1 += 'vec4 _qn=vec4(_qc*_wn.x+_qg*_wn.y+_ql*_wn.z);\n';
            var1 += 'vec4 _ix=vec4(_qn.rgb*_la.rgb,_la.a);\n';
        } else if (arg0.isEnabled(EffectType.field_217)) {
            var1 += 'vec4 _ix=_la;\n';
        } else if (arg0.isEnabled(EffectType.field_218)) {
            var1 += 'vec4 _ix=fract(gl_FragCoord.z*_wg);\n';
            var1 += '_ix-=_ix.xxyz*_wh;\n';
        }

        if (arg0.isEnabled(EffectType.field_207)) {
            var1 += 'float _lm=max(dot(_lc,_o),0.0);\n';
            var1 += 'vec3 _pm=_m+_p*_lm-_r*_lm;\n';
        } else if (arg0.isEnabled(EffectType.field_206)) {
            var1 += 'vec3 _pm=vec3(1.0,1.0,1.0);\n';
        }

        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += '_pm*=_kp(_le,_bp,_bm,_bq,vViewSpaceDepth);\n';
        }
        if (arg0.isEnabled(EffectType.field_209)) {
            var1 += '_pm*=texture2D(_wr,gl_FragCoord.xy*_ws).x;\n';
        }
        if (arg0.isEnabled(EffectType.field_207) || arg0.isEnabled(EffectType.field_206)) {
            var1 += '_ix=vec4(_lc.xzy*0.5+0.5,_ix.a);\n';
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += '_ix=_zs(_ix,_cj,_cn,_cl);\n';
        }
        if (arg0.isEnabled(EffectType.field_210)) {
            var1 += '_ix=_ix*(1.0-_pv.w)+vec4(_pv.rgb,1.0)*_pv.w;\n';
        }
        var1 += 'gl_FragColor=_ix;\n';
        var1 += '}\n';
        return var1;
    }

    // 858 obf: bootstrap.by._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_207)) {
            var1.push(ShaderElement.field_104);
            var1.push(ShaderElement.field_105);
            var1.push(ShaderElement.field_106);
            var1.push(ShaderElement.field_107);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.uTextureAtlasPrimary);
            var1.push(ShaderElement.uAtlasMetaPrimary);
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.push(ShaderElement.uTextureAtlasSecondary);
                var1.push(ShaderElement.uAtlasMetaSecondary);
            }
        }
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1.push(ShaderElement.field_112);
            var1.push(ShaderElement.field_111);
            var1.push(ShaderElement.field_113);
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1.push(ShaderElement.uFogColour);
            var1.push(ShaderElement.uFogFar);
            var1.push(ShaderElement.uFogNear);
        }
        if (arg0.isEnabled(EffectType.field_211)) {
            var1.push(ShaderElement.field_148);
        }
        return var1;
    }
}
