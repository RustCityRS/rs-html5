import type { EffectList } from '../../../../../effects/EffectList';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';
import { LightScatteringEffectShader } from '../../../effects/lightscattering/LightScatteringEffectShader';

// 855 obf: h.fab.a
// 855 obf: h.fab
export class ModelGeometryVS {
    private constructor() {}

    // 855 obf: h.fab._oi
    static method_6453(): string {
        {
            return '';
        }
    }

    // 855 obf: h.fab._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec3 _gx;\n';
        if (arg0.isEnabled(EffectType.field_8656)) {
            var1 += 'attribute vec4 _ha;\n';
        }
        if (arg0.isEnabled(EffectType.field_8648) || (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && (arg0.isEnabled(EffectType.field_8645) || arg0.isEnabled(EffectType.field_8646) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            var1 += 'attribute vec2 _gz;\n';
        }
        if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648) && arg0.isEnabled(EffectType.field_8646) && arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var1 += 'attribute float _hz;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'attribute vec2 _hh;\n';
            var1 += 'attribute vec4 _hi;\n';
            var1 += 'attribute vec4 _hy;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg0.isEnabled(EffectType.field_8651)) {
            var1 += 'attribute vec4 _hc;\n';
        }
        if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648)) {
            var1 += 'uniform vec3 _ez;\n';
        }
        var1 += 'uniform mat4 _f;\n';
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat4 _b;\n';
        if (arg0.isEnabled(EffectType.field_8648) || (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && (arg0.isEnabled(EffectType.field_8645) || arg0.isEnabled(EffectType.field_8646) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            var1 += 'uniform mat3 _h;\n';
        }
        if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648)) {
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING) || arg0.isEnabled(EffectType.field_8645)) {
                var1 += 'uniform vec3 _n;\n';
            }
            if (arg0.isEnabled(EffectType.field_8645) && !arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1 += 'uniform vec3 _m;\n';
                var1 += 'uniform vec3 _o;\n';
                var1 += 'uniform vec3 _p;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_8656)) {
            var1 += 'uniform vec4 _fa;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'uniform float _ba;\n';
        }
        if (arg0.isEnabled(EffectType.field_8651)) {
            var1 += 'uniform vec4 _bb[' + 3 * AnimationConstants.MAX_BONECOUNT + '];\n';
            if (arg0.isEnabled(EffectType.field_8656)) {
                var1 += 'uniform vec4 _bc[' + AnimationConstants.MAX_LABELCOUNT + '];\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'uniform mat4 _bh;\n';
            var1 += 'const mat4 _vr=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_8653)) {
            var1 += 'uniform float _ef;\n';
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVSUniforms(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648) && (arg0.isEnabled(EffectType.POINT_LIGHTING) || arg0.isEnabled(EffectType.field_8649))) {
            var1 += 'varying vec4 _lc;\n';
        }
        if (arg0.isEnabled(EffectType.field_8656)) {
            var1 += 'varying vec4 _jg;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec4 _le;\n';
            var1 += 'varying vec4 _nu;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_8648)) {
            var1 += 'varying vec4 _lg;\n';
        } else if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && (arg0.isEnabled(EffectType.field_8646) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE))) {
            var1 += 'varying vec3 _lg;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648) && arg0.isEnabled(EffectType.field_8646) && arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'varying vec4 _li;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _lj;\n';
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVaryings(arg0);
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVSFunctions(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_8651)) {
            var1 += 'int _vt=int(_hc.y*3.0);\n';
            var1 += 'mat4 _vu=mat4(';
            var1 += 'vec4(_bb[_vt].xyz,0.0),';
            var1 += 'vec4(_bb[_vt].w,_bb[_vt+1].xy,0.0),';
            var1 += 'vec4(_bb[_vt+1].zw,_bb[_vt+2].x,0.0),';
            var1 += 'vec4(_bb[_vt+2].yzw,1.0));\n';
            if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648) && (arg0.isEnabled(EffectType.POINT_LIGHTING) || arg0.isEnabled(EffectType.field_8649))) {
                var1 += 'vec4 _vw=_f*_vu*vec4(_gx,1.0);\n';
                if (arg0.isEnabled(EffectType.field_8653)) {
                    var1 += '_vw.y=clamp(_vw.y,_ef,999999.99);\n';
                }
                var1 += '_lc=_vw;\n';
                var1 += 'gl_Position=_b*_d*_vw;\n';
                if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
                    var1 += '_li=_vr*_bh*_vw;\n';
                }
            } else {
                var1 += 'vec4 _vw=_f*_vu*vec4(_gx,1.0);\n';
                if (arg0.isEnabled(EffectType.field_8653)) {
                    var1 += '_vw.y=clamp(_vw.y,_ef,999999.99);\n';
                }
                var1 += 'gl_Position=_b*_d*_vw;\n';
                if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
                    var1 += '_li=_vr*_bh*_vw;\n';
                }
            }
        } else if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648) && (arg0.isEnabled(EffectType.POINT_LIGHTING) || arg0.isEnabled(EffectType.field_8649))) {
            var1 += 'vec4 _vw=_f*vec4(_gx,1.0);\n';
            if (arg0.isEnabled(EffectType.field_8653)) {
                var1 += '_vw.y=clamp(_vw.y,_ef,999999.99);\n';
            }
            var1 += '_lc=_vw;\n';
            var1 += 'gl_Position=_b*_d*_vw;\n';
            if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += '_li=_vr*_bh*_vw;\n';
            }
        } else {
            var1 += 'vec4 _vw=_f*vec4(_gx,1.0);\n';
            if (arg0.isEnabled(EffectType.field_8653)) {
                var1 += '_vw.y=clamp(_vw.y,_ef,999999.99);\n';
            }
            var1 += 'gl_Position=_b*_d*_vw;\n';
            if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += '_li=_vr*_bh*_vw;\n';
            }
        }

        if (arg0.isEnabled(EffectType.field_8656)) {
            var1 += '_jg=_ha;\n';
            if (arg0.isEnabled(EffectType.field_8651)) {
                var1 += '_jg.a+=_bc[int(_hc.z)].a;\n';
            }
            var1 += '_jg+=_fa;\n';
        }
        if (arg0.isEnabled(EffectType.field_8648) || (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && (arg0.isEnabled(EffectType.field_8646) || arg0.isEnabled(EffectType.field_8645) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            var1 += 'vec2 _vy=vec2(_gz.x,_gz.y)/16384.0-2.0;\n';
            var1 += 'float _wa=dot(_vy,_vy);\n';
            var1 += 'float _wc=sqrt(1.0-_wa/4.0);\n';
            var1 += 'vec3 _we=vec3(_vy.xy*_wc,1.0-_wa/2.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_8648)) {
            if (arg0.isEnabled(EffectType.field_8651)) {
                var1 += '_lg.xyz=_h*mat3(_vu)*_we;\n';
            } else {
                var1 += '_lg.xyz=_h*_we;\n';
            }
        } else if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657)) {
            if (arg0.isEnabled(EffectType.field_8646) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                if (arg0.isEnabled(EffectType.field_8651)) {
                    var1 += '_lg.xyz=_h*mat3(_vu)*_we;\n';
                } else {
                    var1 += '_lg.xyz=_h*_we;\n';
                }
            } else if (arg0.isEnabled(EffectType.field_8645)) {
                if (arg0.isEnabled(EffectType.field_8651)) {
                    var1 += 'vec3 _wf=_h*mat3(_vu)*_we;\n';
                } else {
                    var1 += 'vec3 _wf=_h*_we;\n';
                }
                var1 += 'float _lp=dot(_wf,_n);\n';
                var1 += 'vec3 _rn=_m+_o*clamp(_lp,0.0,1.0)+_p*clamp(_lp,-1.0,0.0);\n';
                var1 += '_jg=vec4(_jg.rgb*_rn,_jg.a);\n';
            }
        }

        if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648) && arg0.isEnabled(EffectType.field_8646) && arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var1 += '_lj.y=_hz;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += '_le.pq=_hi.st;\n';
            var1 += '_le.st=_hh.st+((_hi.pq-32768.0)/8192.0*_ba);\n';
            var1 += '_nu=_hy;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += '_lj.x=_hc.x;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_8648)) {
            var1 += '_lg=_d*_lg;\n';
            var1 += '_vw=_b*_d*_vw;\n';
            var1 += '_lg.w=_vw.z/_vw.w;\n';
        } else if (arg0.isEnabled(EffectType.field_8662) || arg0.isEnabled(EffectType.field_8657)) {
            var1 += 'const float _wh=-1.0;\n';
            var1 += 'gl_Position.z=max(_wh, gl_Position.z);\n';
        } else {
            if (arg0.isEnabled(EffectType.POINT_LIGHTING) || arg0.isEnabled(EffectType.field_8649)) {
                var1 += 'vec3 _io=_lc.xyz-_ez;\n';
            } else {
                var1 += 'vec3 _io=_vw.xyz-_ez;\n';
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += '_lj.z=length(_io.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'ComputeInOutScattering(_io, length(_io), _n, _zt, _zv);\n';
            }
        }

        var1 += '}\n';
        return var1;
    }

    // 855 obf: h.fab._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.aVertexPosition);
        if (arg0.isEnabled(EffectType.field_8656)) {
            var1.push(ShaderElement.field_8628);
        }
        if (arg0.isEnabled(EffectType.field_8648) || (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && (arg0.isEnabled(EffectType.field_8645) || arg0.isEnabled(EffectType.field_8646) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            var1.push(ShaderElement.field_8627);
        }
        if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648) && arg0.isEnabled(EffectType.field_8646) && arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var1.push(ShaderElement.field_8643);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.field_8632);
            var1.push(ShaderElement.uTextureAtlas);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg0.isEnabled(EffectType.field_8651)) {
            var1.push(ShaderElement.field_8629);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.field_8642);
        }
        if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648)) {
            var1.push(ShaderElement.uCameraPosition);
        }
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uModelMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        if (arg0.isEnabled(EffectType.field_8648) || (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && (arg0.isEnabled(EffectType.field_8645) || arg0.isEnabled(EffectType.field_8646)))) {
            var1.push(ShaderElement.field_8539);
        }
        if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648)) {
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING) || arg0.isEnabled(EffectType.field_8645)) {
                var1.push(ShaderElement.field_8544);
            }
            if (arg0.isEnabled(EffectType.field_8645) && !arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.push(ShaderElement.field_8543);
                var1.push(ShaderElement.field_8545);
                var1.push(ShaderElement.field_8546);
            }
        }
        if (arg0.isEnabled(EffectType.field_8656)) {
            var1.push(ShaderElement.field_8597);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.field_8549);
        }
        if (arg0.isEnabled(EffectType.field_8651)) {
            var1.push(ShaderElement.uBoneTransforms);
            if (arg0.isEnabled(EffectType.field_8656)) {
                var1.push(ShaderElement.uLabelDeltas);
            }
        }
        if (!arg0.isEnabled(EffectType.field_8662) && !arg0.isEnabled(EffectType.field_8657) && !arg0.isEnabled(EffectType.field_8648) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1.push(ShaderElement.uSunlightViewMatrix);
        }
        if (arg0.isEnabled(EffectType.field_8653)) {
            var1.push(ShaderElement.field_8585);
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.field_8561);
            var1.push(ShaderElement.field_8562);
            var1.push(ShaderElement.field_8563);
            var1.push(ShaderElement.field_8564);
            var1.push(ShaderElement.field_8565);
        }
        return var1;
    }
}
