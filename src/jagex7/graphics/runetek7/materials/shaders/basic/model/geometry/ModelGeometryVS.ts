import type { EffectList } from '../../../../../effects/EffectList';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';
import { LightScatteringEffectShader } from '../../../effects/lightscattering/LightScatteringEffectShader';

// 858 obf: bootstrap.ga.a
// 858 obf: bootstrap.ga
export class ModelGeometryVS {
    private constructor() {}

    // 858 obf: bootstrap.ga._mz
    static method_86(): string {
        {
            return '';
        }
    }

    // 858 obf: bootstrap.ga._nc
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec3 _hl;\n';
        if (arg0.isEnabled(EffectType.field_217)) {
            var1 += 'attribute vec4 _ho;\n';
        }
        if (arg0.isEnabled(EffectType.field_209) || (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && (arg0.isEnabled(EffectType.field_206) || arg0.isEnabled(EffectType.field_207) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            var1 += 'attribute vec2 _hn;\n';
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.field_207) && arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var1 += 'attribute float _io;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'attribute vec2 _hv;\n';
            var1 += 'attribute vec4 _hx;\n';
            var1 += 'attribute vec4 _in;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg0.isEnabled(EffectType.field_212)) {
            var1 += 'attribute vec4 _hq;\n';
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209)) {
            var1 += 'uniform vec3 _fm;\n';
        }
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat4 _c;\n';
        if (arg0.isEnabled(EffectType.field_209) || (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && (arg0.isEnabled(EffectType.field_206) || arg0.isEnabled(EffectType.field_207) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            var1 += 'uniform mat3 _f;\n';
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209)) {
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING) || arg0.isEnabled(EffectType.field_206)) {
                var1 += 'uniform vec3 _o;\n';
            }
            if (arg0.isEnabled(EffectType.field_206) && !arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1 += 'uniform vec3 _m;\n';
                var1 += 'uniform vec3 _p;\n';
                var1 += 'uniform vec3 _r;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_217)) {
            var1 += 'uniform vec4 _fo;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'uniform float _be;\n';
        }
        if (arg0.isEnabled(EffectType.field_212)) {
            var1 += 'uniform vec4 _bg[' + 3 * AnimationConstants.MAX_BONECOUNT + '];\n';
            if (arg0.isEnabled(EffectType.field_217)) {
                var1 += 'uniform vec4 _bi[' + AnimationConstants.MAX_LABELCOUNT + '];\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'uniform mat4 _bo;\n';
            var1 += 'const mat4 _ow=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_214)) {
            var1 += 'uniform float _es;\n';
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVSUniforms(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && (arg0.isEnabled(EffectType.POINT_LIGHTING) || arg0.isEnabled(EffectType.field_210))) {
            var1 += 'varying vec4 _kz;\n';
        }
        if (arg0.isEnabled(EffectType.field_217)) {
            var1 += 'varying vec4 _la;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec4 _lb;\n';
            var1 += 'varying vec4 _ox;\n';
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
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVSFunctions(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_212)) {
            var1 += 'int _oz=int(_hq.y*3.0);\n';
            var1 += 'mat4 _pb=mat4(';
            var1 += 'vec4(_bg[_oz].xyz,0.0),';
            var1 += 'vec4(_bg[_oz].w,_bg[_oz+1].xy,0.0),';
            var1 += 'vec4(_bg[_oz+1].zw,_bg[_oz+2].x,0.0),';
            var1 += 'vec4(_bg[_oz+2].yzw,1.0));\n';
            if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && (arg0.isEnabled(EffectType.POINT_LIGHTING) || arg0.isEnabled(EffectType.field_210))) {
                var1 += 'vec4 _pd=_e*_pb*vec4(_hl,1.0);\n';
                if (arg0.isEnabled(EffectType.field_214)) {
                    var1 += '_pd.y=clamp(_pd.y,_es,999999.99);\n';
                }
                var1 += '_kz=_pd;\n';
                var1 += 'gl_Position=_c*_d*_pd;\n';
                if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
                    var1 += '_le=_ow*_bo*_pd;\n';
                }
            } else {
                var1 += 'vec4 _pd=_e*_pb*vec4(_hl,1.0);\n';
                if (arg0.isEnabled(EffectType.field_214)) {
                    var1 += '_pd.y=clamp(_pd.y,_es,999999.99);\n';
                }
                var1 += 'gl_Position=_c*_d*_pd;\n';
                if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
                    var1 += '_le=_ow*_bo*_pd;\n';
                }
            }
        } else if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && (arg0.isEnabled(EffectType.POINT_LIGHTING) || arg0.isEnabled(EffectType.field_210))) {
            var1 += 'vec4 _pd=_e*vec4(_hl,1.0);\n';
            if (arg0.isEnabled(EffectType.field_214)) {
                var1 += '_pd.y=clamp(_pd.y,_es,999999.99);\n';
            }
            var1 += '_kz=_pd;\n';
            var1 += 'gl_Position=_c*_d*_pd;\n';
            if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += '_le=_ow*_bo*_pd;\n';
            }
        } else {
            var1 += 'vec4 _pd=_e*vec4(_hl,1.0);\n';
            if (arg0.isEnabled(EffectType.field_214)) {
                var1 += '_pd.y=clamp(_pd.y,_es,999999.99);\n';
            }
            var1 += 'gl_Position=_c*_d*_pd;\n';
            if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += '_le=_ow*_bo*_pd;\n';
            }
        }

        if (arg0.isEnabled(EffectType.field_217)) {
            var1 += '_la=_ho;\n';
            if (arg0.isEnabled(EffectType.field_212)) {
                var1 += '_la.a+=_bi[int(_hq.z)].a;\n';
            }
            var1 += '_la+=_fo;\n';
        }
        if (arg0.isEnabled(EffectType.field_209) || (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && (arg0.isEnabled(EffectType.field_207) || arg0.isEnabled(EffectType.field_206) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            var1 += 'vec2 _pe=vec2(_hn.x,_hn.y)/16384.0-2.0;\n';
            var1 += 'float _pf=dot(_pe,_pe);\n';
            var1 += 'float _ph=sqrt(1.0-_pf/4.0);\n';
            var1 += 'vec3 _pj=vec3(_pe.xy*_ph,1.0-_pf/2.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_209)) {
            if (arg0.isEnabled(EffectType.field_212)) {
                var1 += '_lc.xyz=_f*mat3(_pb)*_pj;\n';
            } else {
                var1 += '_lc.xyz=_f*_pj;\n';
            }
        } else if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218)) {
            if (arg0.isEnabled(EffectType.field_207) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                if (arg0.isEnabled(EffectType.field_212)) {
                    var1 += '_lc.xyz=_f*mat3(_pb)*_pj;\n';
                } else {
                    var1 += '_lc.xyz=_f*_pj;\n';
                }
            } else if (arg0.isEnabled(EffectType.field_206)) {
                if (arg0.isEnabled(EffectType.field_212)) {
                    var1 += 'vec3 _pl=_f*mat3(_pb)*_pj;\n';
                } else {
                    var1 += 'vec3 _pl=_f*_pj;\n';
                }
                var1 += 'float _lm=dot(_pl,_o);\n';
                var1 += 'vec3 _pm=_m+_p*clamp(_lm,0.0,1.0)+_r*clamp(_lm,-1.0,0.0);\n';
                var1 += '_la=vec4(_la.rgb*_pm,_la.a);\n';
            }
        }

        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.field_207) && arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var1 += '_lg.y=_io;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += '_lb.pq=_hx.st;\n';
            var1 += '_lb.st=_hv.st+((_hx.pq-32768.0)/8192.0*_be);\n';
            var1 += '_ox=_in;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += '_lg.x=_hq.x;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_209)) {
            var1 += '_lc=_d*_lc;\n';
            var1 += '_pd=_c*_d*_pd;\n';
            var1 += '_lc.w=_pd.z/_pd.w;\n';
        } else if (arg0.isEnabled(EffectType.field_223) || arg0.isEnabled(EffectType.field_218)) {
            var1 += 'const float _pn=-1.0;\n';
            var1 += 'gl_Position.z=max(_pn, gl_Position.z);\n';
        } else {
            if (arg0.isEnabled(EffectType.POINT_LIGHTING) || arg0.isEnabled(EffectType.field_210)) {
                var1 += 'vec3 _iz=_kz.xyz-_fm;\n';
            } else {
                var1 += 'vec3 _iz=_pd.xyz-_fm;\n';
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += '_lg.z=length(_iz.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'ComputeInOutScattering(_iz, length(_iz), _o, _rk, _rl);\n';
            }
        }

        var1 += '}\n';
        return var1;
    }

    // 858 obf: bootstrap.ga._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.aVertexPosition);
        if (arg0.isEnabled(EffectType.field_217)) {
            var1.push(ShaderElement.field_189);
        }
        if (arg0.isEnabled(EffectType.field_209) || (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && (arg0.isEnabled(EffectType.field_206) || arg0.isEnabled(EffectType.field_207) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            var1.push(ShaderElement.field_188);
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.field_207) && arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var1.push(ShaderElement.field_204);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.field_193);
            var1.push(ShaderElement.uTextureAtlas);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg0.isEnabled(EffectType.field_212)) {
            var1.push(ShaderElement.field_190);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.field_203);
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209)) {
            var1.push(ShaderElement.uCameraPosition);
        }
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uModelMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        if (arg0.isEnabled(EffectType.field_209) || (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && (arg0.isEnabled(EffectType.field_206) || arg0.isEnabled(EffectType.field_207)))) {
            var1.push(ShaderElement.field_100);
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209)) {
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING) || arg0.isEnabled(EffectType.field_206)) {
                var1.push(ShaderElement.field_105);
            }
            if (arg0.isEnabled(EffectType.field_206) && !arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.push(ShaderElement.field_104);
                var1.push(ShaderElement.field_106);
                var1.push(ShaderElement.field_107);
            }
        }
        if (arg0.isEnabled(EffectType.field_217)) {
            var1.push(ShaderElement.field_158);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.field_110);
        }
        if (arg0.isEnabled(EffectType.field_212)) {
            var1.push(ShaderElement.uBoneTransforms);
            if (arg0.isEnabled(EffectType.field_217)) {
                var1.push(ShaderElement.uLabelDeltas);
            }
        }
        if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && !arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1.push(ShaderElement.uSunlightViewMatrix);
        }
        if (arg0.isEnabled(EffectType.field_214)) {
            var1.push(ShaderElement.field_146);
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.field_122);
            var1.push(ShaderElement.field_123);
            var1.push(ShaderElement.field_124);
            var1.push(ShaderElement.field_125);
            var1.push(ShaderElement.field_126);
        }
        return var1;
    }
}
