import type { EffectList } from '../../../../effects/EffectList';
import { UnpackRGBAUtils } from '../../../../../shaderlib/utils/UnpackRGBAUtils';
import { UnpackUtils } from '../../../../../shaderlib/utils/UnpackUtils';
import { EffectType } from '../../../../effects/EffectType';
import { PointLightConstants } from '../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../ShaderElement';
import { LightScatteringEffectShader } from '../../effects/lightscattering/LightScatteringEffectShader';
import { DistanceFog } from '../../shared/DistanceFog';
import { ShadowMapFiltering } from '../../shared/ShadowMapFiltering';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 858 obf: bootstrap.bgt.b
// 858 obf: bootstrap.bgt
export class TerrainFS {
    // 858 obf: bootstrap.bgt.c
    static #field_2734 = '';

    // 858 obf: bootstrap.bgt.a
    static #method_2920(arg0: number): void {
        TerrainFS.#field_2734 += 'vec3 _kw;\n';
        TerrainFS.#field_2734 += 'float _kx;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            TerrainFS.#field_2734 += '_kw=_bt[' + var1 + '].xyz-_pw.xyz;\n';
            TerrainFS.#field_2734 += '_kx=clamp(dot(_lk,normalize(_kw)),0.0,1.0);\n';
            TerrainFS.#field_2734 += '_kx*=1.0-clamp(length(_kw)*_bt[' + var1 + '].w,0.0,1.0);\n';
            TerrainFS.#field_2734 += '_kx*=clamp(_bs-' + var1 + '.0, 0.0, 1.0);\n';
            TerrainFS.#field_2734 += '_pm=_pm+_bbd(float(_bu[' + var1 + ']))*_kx;\n';
        }
    }

    private constructor() {}

    // 858 obf: bootstrap.bgt._mz
    static method_86(): string {
        {
            return '';
        }
    }

    // 858 obf: bootstrap.bgt._nc
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_209)) {
            var1 += 'varying vec4 _lc;\n';
            if (arg0.isEnabled(EffectType.field_211)) {
                var1 += 'uniform vec4 _eu;\n';
            }
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_211)) {
                var1 += 'float _li=_rt(gl_FragCoord.xy,_eu.xy);\n';
                var1 += 'if (_li<_eu.z && (1.0/gl_FragCoord.w)<_eu.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
            }
            var1 += 'gl_FragColor=_lc*0.5+0.5;\n';
            var1 += '}\n';
        } else {
            if (arg0.isEnabled(EffectType.field_217)) {
                var1 += 'varying vec4 _la;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_207)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += 'varying mat4 _lb;\n';
            }
            if (arg0.isEnabled(EffectType.field_210)) {
                var1 += 'varying vec4 _pv;\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += LightScatteringEffectShader.buildVaryings(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _lc;\n';
                var1 += 'varying vec4 _pw;\n';
            }
            if (arg0.isEnabled(EffectType.field_207)) {
                var1 += 'uniform vec3 _m;\n';
                var1 += 'uniform vec3 _o;\n';
                var1 += 'uniform vec3 _p;\n';
                var1 += 'uniform vec3 _r;\n';
                if (arg0.isEnabled(EffectType.POINT_LIGHTING)) {
                    var1 += 'uniform vec4 _bt[' + PointLightConstants.MAX_TERRAIN_POINTLIGHTS + '];\n';
                    var1 += 'uniform int _bu[' + PointLightConstants.MAX_TERRAIN_POINTLIGHTS + '];\n';
                    var1 += 'uniform float _bs;\n';
                }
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
                var1 += 'uniform mat4 _bo;\n';
                var1 += 'uniform vec4 _bq;\n';
                var1 += 'const mat4 _ow=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
                var1 += 'uniform vec4 _cj;\n';
                var1 += 'uniform float _cl;\n';
                var1 += 'uniform float _cn;\n';
            }
            if (arg0.isEnabled(EffectType.field_211)) {
                var1 += 'uniform vec4 _eu;\n';
            }
            var1 += UnpackRGBAUtils.getSource(arg0);
            var1 += UnpackUtils.getSource(arg0);
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.REPEAT);
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += ShadowMapFiltering.getSource(arg0);
            }
            if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
                var1 += DistanceFog.getSource(arg0);
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += LightScatteringEffectShader.buildFSFunctions(arg0);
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
                    var1 += 'vec4 _pz=_lb[0];\n';
                    var1 += 'float _qb=step(32768.0,_pz.w);\n';
                    var1 += '_pz.w=_pz.w-_qb*65536.0;\n';
                    var1 += 'vec4 _qc=_wc(_pz,_w,_z,_qb,_y,_ba);\n';
                    var1 += 'vec4 _qe=_lb[1];\n';
                    var1 += 'float _qf=step(32768.0,_qe.w);\n';
                    var1 += '_qe.w=_qe.w-_qf*65536.0;\n';
                    var1 += 'vec4 _qg=_wc(_qe,_w,_z,_qf,_y,_ba);\n';
                    var1 += 'vec4 _qi=_lb[2];\n';
                    var1 += 'float _qj=step(32768.0,_qi.w);\n';
                    var1 += '_qi.w=_qi.w-_qj*65536.0;\n';
                    var1 += 'vec4 _ql=_wc(_qi,_w,_z,_qj,_y,_ba);\n';
                } else {
                    var1 += 'vec4 _qc=_wc(_lb[0],_w,_y);\n';
                    var1 += 'vec4 _qg=_wc(_lb[1],_w,_y);\n';
                    var1 += 'vec4 _ql=_wc(_lb[2],_w,_y);\n';
                }
                var1 += 'vec4 _qn=vec4(_qc*_lb[3].x+_qg*_lb[3].y+_ql*_lb[3].z);\n';
                var1 += 'vec4 _ix=vec4(_qn.rgb*_la.rgb,_la.a);\n';
            } else if (arg0.isEnabled(EffectType.field_217)) {
                var1 += 'vec4 _ix=_la;\n';
            } else if (arg0.isEnabled(EffectType.field_223)) {
                var1 += 'vec4 _ix=vec4(1.0,1.0,1.0,1.0);\n';
            } else if (arg0.isEnabled(EffectType.field_218)) {
                if (arg0.isEnabled(EffectType.field_219)) {
                    var1 += 'vec4 _ix=vec4(0.0,0.0,0.0,1.0);\n';
                } else {
                    var1 += 'vec4 _ix=_wf(gl_FragCoord.z);\n';
                }
            }

            if (arg0.isEnabled(EffectType.field_207)) {
                var1 += 'vec3 _lk=normalize(_lc);\n';
                var1 += 'float _lm=dot(_lk,_o);\n';
                var1 += 'vec3 _pm=_m+_p*clamp(_lm,0.0,1.0)+_r*clamp(_lm,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.POINT_LIGHTING)) {
                    if (TerrainFS.#field_2734.length === 0) {
                        TerrainFS.#method_2920(PointLightConstants.MAX_TERRAIN_POINTLIGHTS);
                    }
                    var1 += TerrainFS.#field_2734;
                }
            } else if (arg0.isEnabled(EffectType.field_206)) {
                var1 += 'vec3 _pm=vec3(1.0,1.0,1.0);\n';
            }

            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += 'float _qo = _kp(_ow*_bo*vec4(_pw.xyz,1.0),_bp,_bm,_bq,_pw.w);\n';
                var1 += '_pm*=_qo;\n';
            }
            if (arg0.isEnabled(EffectType.field_209)) {
                var1 += '_pm*=texture2D(_wr,gl_FragCoord.xy*_ws).x;\n';
            }
            if (arg0.isEnabled(EffectType.field_207) || arg0.isEnabled(EffectType.field_206)) {
                var1 += '_ix=vec4(_ix.rgb*_pm,_ix.a);\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += '_ix.xyz=_ss(_ix.xyz, _rk, _rl);\n';
            }
            if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
                var1 += '_ix=_zs(_ix,_cj,_cn,_cl);\n';
            }
            if (arg0.isEnabled(EffectType.field_210)) {
                var1 += '_ix=_ix*(1.0-_pv.w)+vec4(_pv.rgb,1.0)*_pv.w;\n';
            }
            var1 += 'gl_FragColor=_ix;\n';
            var1 += '}\n';
        }
        return var1;
    }

    // 858 obf: bootstrap.bgt._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_211)) {
            var1.push(ShaderElement.field_148);
        }
        if (arg0.isEnabled(EffectType.field_209)) {
        } else {
            if (arg0.isEnabled(EffectType.field_207)) {
                var1.push(ShaderElement.field_104);
                var1.push(ShaderElement.field_105);
                var1.push(ShaderElement.field_106);
                var1.push(ShaderElement.field_107);
                if (arg0.isEnabled(EffectType.POINT_LIGHTING)) {
                    var1.push(ShaderElement.uPointLightPositions);
                    var1.push(ShaderElement.uPointLightColours);
                    var1.push(ShaderElement.uPointLightCount);
                }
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
                var1.push(ShaderElement.uSunlightViewMatrix);
                var1.push(ShaderElement.field_113);
            }
            if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
                var1.push(ShaderElement.uFogColour);
                var1.push(ShaderElement.uFogFar);
                var1.push(ShaderElement.uFogNear);
            }
        }
        return var1;
    }
}
