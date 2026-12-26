import type { EffectList } from '../../../../../effects/EffectList';
import { UnpackRGBAUtils } from '../../../../../../shaderlib/utils/UnpackRGBAUtils';
import { UnpackUtils } from '../../../../../../shaderlib/utils/UnpackUtils';
import { EffectType } from '../../../../../effects/EffectType';
import { PointLightConstants } from '../../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../../ShaderElement';
import { LightScatteringEffectShader } from '../../../effects/lightscattering/LightScatteringEffectShader';
import { DistanceFog } from '../../../shared/DistanceFog';
import { ShadowMapFiltering } from '../../../shared/ShadowMapFiltering';
import { TextureAtlasLookup } from '../../../shared/TextureAtlasLookup';

// 858 obf: bootstrap.bbg.b
// 858 obf: bootstrap.bbg
export class ModelGeometryFS {
    // 858 obf: bootstrap.bbg.c
    static #field_2742 = '';

    // 858 obf: bootstrap.bbg.a
    static #method_2933(arg0: number): void {
        ModelGeometryFS.#field_2742 += 'vec3 _kw;\n';
        ModelGeometryFS.#field_2742 += 'float _kx;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            ModelGeometryFS.#field_2742 += '_kw=_bt[' + var1 + '].xyz-_kz.xyz;\n';
            ModelGeometryFS.#field_2742 += '_kx=clamp(dot(_lk,normalize(_kw)),0.0,1.0);\n';
            ModelGeometryFS.#field_2742 += '_kx*=1.0-clamp(length(_kw)*_bt[' + var1 + '].w,0.0,1.0);\n';
            ModelGeometryFS.#field_2742 += '_kx*=clamp(_bs-' + var1 + '.0, 0.0, 1.0);\n';
            ModelGeometryFS.#field_2742 += '_ln=_ln+_bbd(float(_bu[' + var1 + ']))*_kx;\n';
        }
    }

    private constructor() {}

    // 858 obf: bootstrap.bbg._mz
    static method_86(): string {
        {
            return '';
        }
    }

    // 858 obf: bootstrap.bbg._nc
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && (arg0.isEnabled(EffectType.POINT_LIGHTING) || arg0.isEnabled(EffectType.field_210))) {
            var1 += 'varying vec4 _kz;\n';
        }
        if (arg0.isEnabled(EffectType.field_217)) {
            var1 += 'varying vec4 _la;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec4 _lb;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_209)) {
            var1 += 'varying vec4 _lc;\n';
        } else if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && (arg0.isEnabled(EffectType.field_207) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE))) {
            var1 += 'varying vec3 _lc;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.field_207) && arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'varying vec4 _le;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _lg;\n';
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVaryings(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.field_207)) {
            var1 += 'uniform vec3 _m;\n';
            var1 += 'uniform vec3 _o;\n';
            var1 += 'uniform vec3 _p;\n';
            var1 += 'uniform vec3 _r;\n';
            if (arg0.isEnabled(EffectType.POINT_LIGHTING)) {
                var1 += 'uniform vec4 _bt[' + PointLightConstants.MAX_MODEL_POINTLIGHTS + '];\n';
                var1 += 'uniform int _bu[' + PointLightConstants.MAX_MODEL_POINTLIGHTS + '];\n';
                var1 += 'uniform float _bs;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && (arg0.isEnabled(EffectType.SPECULAR_LIGHTING) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE))) {
            var1 += 'uniform vec3 _fj;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _y;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'uniform sampler2D _z;\n';
                var1 += 'uniform vec3 _ba;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'uniform sampler2D _bp;\n';
            var1 += 'uniform float _bm;\n';
            var1 += 'uniform vec4 _bq;\n';
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += 'uniform vec4 _cj;\n';
            var1 += 'uniform float _cl;\n';
            var1 += 'uniform float _cn;\n';
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.field_210)) {
            var1 += 'uniform vec4 _ei;\n';
            var1 += 'uniform float _ek;\n';
            var1 += 'uniform float _em;\n';
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            var1 += 'uniform samplerCube _da;\n';
        }
        if (arg0.isEnabled(EffectType.field_211)) {
            var1 += 'uniform vec4 _eu;\n';
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1 += 'uniform float _ex;\n';
        }
        var1 += UnpackRGBAUtils.getSource(arg0);
        var1 += UnpackUtils.getSource(arg0);
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += ShadowMapFiltering.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += DistanceFog.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildFSFunctions(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_211)) {
            var1 += 'float _li=_rt(gl_FragCoord.xy,_eu.xy);\n';
            var1 += 'if (_li<_eu.z && (1.0/gl_FragCoord.w)<_eu.w) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'vec4 _lj=_wc(_lb,_w,_z,_lg.x,_y,_ba);\n';
            } else {
                var1 += 'vec4 _lj=_wc(_lb,_w,_y);\n';
            }
            if (arg0.isEnabled(EffectType.field_217)) {
                var1 += 'vec4 _ix=_lj*_la;\n';
            } else {
                var1 += 'vec4 _ix=_lj;\n';
            }
        } else if (arg0.isEnabled(EffectType.field_217)) {
            var1 += 'vec4 _ix=_la;\n';
        } else {
            var1 += 'vec4 _ix=vec4(0.0,0.0,0.0,1.0);\n';
        }

        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209)) {
            if (arg0.isEnabled(EffectType.field_207) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1 += 'vec3 _lk=normalize(_lc.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_207)) {
                var1 += 'float _lm=dot(_lk,_o);\n';
                var1 += 'vec3 _ln=_m+_p*clamp(_lm,0.0,1.0)+_r*clamp(_lm,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1 += 'vec3 _lp=reflect(-_o,_lk);\n';
                    var1 += 'float _lr=pow(max(dot(_lp,-_fj),0.0),_lg.y)*_ix.a;\n';
                    var1 += 'vec3 _ls=_lr*_p;\n';
                    if (arg0.isEnabled(EffectType.field_217)) {
                        var1 += '_ix.a=_la.a;\n';
                    }
                } else {
                    var1 += 'vec3 _ls=vec3(0.0,0.0,0.0);\n';
                }
                if (arg0.isEnabled(EffectType.POINT_LIGHTING)) {
                    if (ModelGeometryFS.#field_2742.length === 0) {
                        ModelGeometryFS.#method_2933(PointLightConstants.MAX_MODEL_POINTLIGHTS);
                    }
                    var1 += ModelGeometryFS.#field_2742;
                }
            } else {
                var1 += 'vec3 _ln=vec3(1.0,1.0,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += 'float _kg=_kp(_le,_bp,_bm,_bq,_lg.z);\n';
            } else {
                var1 += 'float _kg=1.0;\n';
            }
            if (arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1 += 'vec3 _lu=reflect(-_fj,-_lk);\n';
                var1 += '_lu.x=-_lu.x;\n';
                var1 += '_lu.y=-_lu.y;\n';
                var1 += '_ix.rgb=textureCube(_da,_lu).rgb*_ix.a+_ix.rgb*(1.0-_ix.a);\n';
                if (arg0.isEnabled(EffectType.field_217)) {
                    var1 += '_ix.a=_la.a;\n';
                }
            }
        }
        if (arg0.isEnabled(EffectType.field_217) && arg0.isEnabled(EffectType.field_227)) {
            var1 += '_ix.a=_la.a;\n';
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1 += 'if (_ix.a<=_ex) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
            var1 += 'else _ix.a=1.0;\n';
        } else if (arg0.isEnabled(EffectType.field_226)) {
            var1 += 'if (_ix.a<=0.0) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_209)) {
            var1 += 'gl_FragColor=_lc*0.5+0.5;\n';
        } else if (arg0.isEnabled(EffectType.field_223)) {
            var1 += '_ix.xyz=vec3(1.0,1.0,1.0);\n';
            var1 += 'gl_FragColor=_ix;\n';
        } else if (arg0.isEnabled(EffectType.field_218)) {
            if (arg0.isEnabled(EffectType.field_219)) {
                var1 += '_ix=vec4(0.0,0.0,0.0,1.0);\n';
            } else {
                var1 += '_ix=_wf(gl_FragCoord.z);\n';
            }
            var1 += 'gl_FragColor=_ix;\n';
        } else {
            if (arg0.isEnabled(EffectType.field_207)) {
                var1 += '_ix=vec4(_ix.rgb*_ln*_kg+step(1.0,_kg)*_ls,_ix.a);\n';
            } else if (arg0.isEnabled(EffectType.field_206)) {
                var1 += '_ix=vec4(_ix.rgb*_ln,_ix.a);\n';
            }

            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += '_ix.xyz=_ss(_ix.xyz, _rk, _rl);\n';
            }
            if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
                var1 += '_ix=_zs(_ix,_cj,_cn,_cl);\n';
            }
            if (arg0.isEnabled(EffectType.field_210)) {
                var1 += 'float _lv=_ek-_kz.y;\n';
                var1 += 'float _lx=0.0;\n';
                var1 += 'if (_lv>0.0) {\n';
                var1 += '	_lx=_lv/(_ek-_em);\n';
                var1 += '	_lx=clamp(_lx,0.0,1.0);\n';
                var1 += '	_ix=_ix*(1.0-_lx)+vec4(_ei,1.0)*_lx;\n';
                var1 += '}\n';
            }
            var1 += 'gl_FragColor=_ix;\n';
        }

        var1 += '}\n';
        return var1;
    }

    // 858 obf: bootstrap.bbg._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.field_207)) {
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
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && (arg0.isEnabled(EffectType.SPECULAR_LIGHTING) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE))) {
            var1.push(ShaderElement.field_156);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.uTextureAtlasPrimary);
            var1.push(ShaderElement.uAtlasMetaPrimary);
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.push(ShaderElement.uTextureAtlasSecondary);
                var1.push(ShaderElement.uAtlasMetaSecondary);
            }
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1.push(ShaderElement.field_112);
            var1.push(ShaderElement.field_111);
            var1.push(ShaderElement.field_113);
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1.push(ShaderElement.uFogColour);
            var1.push(ShaderElement.uFogFar);
            var1.push(ShaderElement.uFogNear);
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.field_210)) {
            var1.push(ShaderElement.field_141);
            var1.push(ShaderElement.field_142);
            var1.push(ShaderElement.field_143);
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            var1.push(ShaderElement.field_128);
        }
        if (arg0.isEnabled(EffectType.field_211)) {
            var1.push(ShaderElement.field_148);
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1.push(ShaderElement.uAlphaTestThreshold);
        }
        return var1;
    }
}
