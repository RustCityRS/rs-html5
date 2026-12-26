import type { EffectList } from '../../../../../effects/EffectList';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';
import { LightScatteringEffectShader } from '../../../effects/lightscattering/LightScatteringEffectShader';

// 858 obf: f.eei.a
// 858 obf: f.eei
export class ModelGeometryVS {
    private constructor() {}

    // 858 obf: f.eei._oi
    static method_4264(): string {
        {
            return '';
        }
    }

    // 858 obf: f.eei._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec3 _he;\n';
        if (arg0.isEnabled(EffectType.field_5468)) {
            var1 += 'attribute vec4 _hg;\n';
        }
        if (arg0.isEnabled(EffectType.field_5460) || (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && (arg0.isEnabled(EffectType.field_5457) || arg0.isEnabled(EffectType.field_5458) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            var1 += 'attribute vec2 _hf;\n';
        }
        if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460) && arg0.isEnabled(EffectType.field_5458) && arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var1 += 'attribute float _if;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'attribute vec2 _hn;\n';
            var1 += 'attribute vec4 _hp;\n';
            var1 += 'attribute vec4 _id;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg0.isEnabled(EffectType.field_5463)) {
            var1 += 'attribute vec4 _hh;\n';
        }
        if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460)) {
            var1 += 'uniform vec3 _fh;\n';
        }
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform mat4 _b;\n';
        if (arg0.isEnabled(EffectType.field_5460) || (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && (arg0.isEnabled(EffectType.field_5457) || arg0.isEnabled(EffectType.field_5458) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            var1 += 'uniform mat3 _e;\n';
        }
        if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460)) {
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING) || arg0.isEnabled(EffectType.field_5457)) {
                var1 += 'uniform vec3 _n;\n';
            }
            if (arg0.isEnabled(EffectType.field_5457) && !arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1 += 'uniform vec3 _l;\n';
                var1 += 'uniform vec3 _p;\n';
                var1 += 'uniform vec3 _q;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_5468)) {
            var1 += 'uniform vec4 _fi;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'uniform float _bd;\n';
        }
        if (arg0.isEnabled(EffectType.field_5463)) {
            var1 += 'uniform vec4 _be[' + 3 * AnimationConstants.MAX_BONECOUNT + '];\n';
            if (arg0.isEnabled(EffectType.field_5468)) {
                var1 += 'uniform vec4 _bg[' + AnimationConstants.MAX_LABELCOUNT + '];\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'uniform mat4 _bk;\n';
            var1 += 'const mat4 _wm=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_5465)) {
            var1 += 'uniform float _eo;\n';
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVSUniforms(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460) && (arg0.isEnabled(EffectType.POINT_LIGHTING) || arg0.isEnabled(EffectType.field_5461))) {
            var1 += 'varying vec4 _lm;\n';
        }
        if (arg0.isEnabled(EffectType.field_5468)) {
            var1 += 'varying vec4 _jn;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec4 _lo;\n';
            var1 += 'varying vec4 _oi;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_5460)) {
            var1 += 'varying vec4 _lp;\n';
        } else if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && (arg0.isEnabled(EffectType.field_5458) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE))) {
            var1 += 'varying vec3 _lp;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460) && arg0.isEnabled(EffectType.field_5458) && arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'varying vec4 _lr;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _ls;\n';
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVaryings(arg0);
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVSFunctions(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_5463)) {
            var1 += 'int _wo=int(_hh.y*3.0);\n';
            var1 += 'mat4 _wq=mat4(';
            var1 += 'vec4(_be[_wo].xyz,0.0),';
            var1 += 'vec4(_be[_wo].w,_be[_wo+1].xy,0.0),';
            var1 += 'vec4(_be[_wo+1].zw,_be[_wo+2].x,0.0),';
            var1 += 'vec4(_be[_wo+2].yzw,1.0));\n';
            if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460) && (arg0.isEnabled(EffectType.POINT_LIGHTING) || arg0.isEnabled(EffectType.field_5461))) {
                var1 += 'vec4 _ws=_d*_wq*vec4(_he,1.0);\n';
                if (arg0.isEnabled(EffectType.field_5465)) {
                    var1 += '_ws.y=clamp(_ws.y,_eo,999999.99);\n';
                }
                var1 += '_lm=_ws;\n';
                var1 += 'gl_Position=_b*_c*_ws;\n';
                if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
                    var1 += '_lr=_wm*_bk*_ws;\n';
                }
            } else {
                var1 += 'vec4 _ws=_d*_wq*vec4(_he,1.0);\n';
                if (arg0.isEnabled(EffectType.field_5465)) {
                    var1 += '_ws.y=clamp(_ws.y,_eo,999999.99);\n';
                }
                var1 += 'gl_Position=_b*_c*_ws;\n';
                if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
                    var1 += '_lr=_wm*_bk*_ws;\n';
                }
            }
        } else if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460) && (arg0.isEnabled(EffectType.POINT_LIGHTING) || arg0.isEnabled(EffectType.field_5461))) {
            var1 += 'vec4 _ws=_d*vec4(_he,1.0);\n';
            if (arg0.isEnabled(EffectType.field_5465)) {
                var1 += '_ws.y=clamp(_ws.y,_eo,999999.99);\n';
            }
            var1 += '_lm=_ws;\n';
            var1 += 'gl_Position=_b*_c*_ws;\n';
            if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += '_lr=_wm*_bk*_ws;\n';
            }
        } else {
            var1 += 'vec4 _ws=_d*vec4(_he,1.0);\n';
            if (arg0.isEnabled(EffectType.field_5465)) {
                var1 += '_ws.y=clamp(_ws.y,_eo,999999.99);\n';
            }
            var1 += 'gl_Position=_b*_c*_ws;\n';
            if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += '_lr=_wm*_bk*_ws;\n';
            }
        }

        if (arg0.isEnabled(EffectType.field_5468)) {
            var1 += '_jn=_hg;\n';
            if (arg0.isEnabled(EffectType.field_5463)) {
                var1 += '_jn.a+=_bg[int(_hh.z)].a;\n';
            }
            var1 += '_jn+=_fi;\n';
        }
        if (arg0.isEnabled(EffectType.field_5460) || (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && (arg0.isEnabled(EffectType.field_5458) || arg0.isEnabled(EffectType.field_5457) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            var1 += 'vec2 _wt=vec2(_hf.x,_hf.y)/16384.0-2.0;\n';
            var1 += 'float _wu=dot(_wt,_wt);\n';
            var1 += 'float _wv=sqrt(1.0-_wu/4.0);\n';
            var1 += 'vec3 _ww=vec3(_wt.xy*_wv,1.0-_wu/2.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_5460)) {
            if (arg0.isEnabled(EffectType.field_5463)) {
                var1 += '_lp.xyz=_e*mat3(_wq)*_ww;\n';
            } else {
                var1 += '_lp.xyz=_e*_ww;\n';
            }
        } else if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469)) {
            if (arg0.isEnabled(EffectType.field_5458) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                if (arg0.isEnabled(EffectType.field_5463)) {
                    var1 += '_lp.xyz=_e*mat3(_wq)*_ww;\n';
                } else {
                    var1 += '_lp.xyz=_e*_ww;\n';
                }
            } else if (arg0.isEnabled(EffectType.field_5457)) {
                if (arg0.isEnabled(EffectType.field_5463)) {
                    var1 += 'vec3 _wx=_e*mat3(_wq)*_ww;\n';
                } else {
                    var1 += 'vec3 _wx=_e*_ww;\n';
                }
                var1 += 'float _lz=dot(_wx,_n);\n';
                var1 += 'vec3 _sd=_l+_p*clamp(_lz,0.0,1.0)+_q*clamp(_lz,-1.0,0.0);\n';
                var1 += '_jn=vec4(_jn.rgb*_sd,_jn.a);\n';
            }
        }

        if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460) && arg0.isEnabled(EffectType.field_5458) && arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var1 += '_ls.y=_if;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += '_lo.pq=_hp.st;\n';
            var1 += '_lo.st=_hn.st+((_hp.pq-32768.0)/8192.0*_bd);\n';
            var1 += '_oi=_id;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += '_ls.x=_hh.x;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_5460)) {
            var1 += '_lp=_c*_lp;\n';
            var1 += '_ws=_b*_c*_ws;\n';
            var1 += '_lp.w=_ws.z/_ws.w;\n';
        } else if (arg0.isEnabled(EffectType.field_5474) || arg0.isEnabled(EffectType.field_5469)) {
            var1 += 'const float _wz=-1.0;\n';
            var1 += 'gl_Position.z=max(_wz, gl_Position.z);\n';
        } else {
            if (arg0.isEnabled(EffectType.POINT_LIGHTING) || arg0.isEnabled(EffectType.field_5461)) {
                var1 += 'vec3 _iv=_lm.xyz-_fh;\n';
            } else {
                var1 += 'vec3 _iv=_ws.xyz-_fh;\n';
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += '_ls.z=length(_iv.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'ComputeInOutScattering(_iv, length(_iv), _n, _bal, _bam);\n';
            }
        }

        var1 += '}\n';
        return var1;
    }

    // 858 obf: f.eei._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.aVertexPosition);
        if (arg0.isEnabled(EffectType.field_5468)) {
            var1.push(ShaderElement.field_5575);
        }
        if (arg0.isEnabled(EffectType.field_5460) || (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && (arg0.isEnabled(EffectType.field_5457) || arg0.isEnabled(EffectType.field_5458) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)))) {
            var1.push(ShaderElement.field_5574);
        }
        if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460) && arg0.isEnabled(EffectType.field_5458) && arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var1.push(ShaderElement.field_5590);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.field_5579);
            var1.push(ShaderElement.uTextureAtlas);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || arg0.isEnabled(EffectType.field_5463)) {
            var1.push(ShaderElement.field_5576);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.field_5589);
        }
        if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460)) {
            var1.push(ShaderElement.uCameraPosition);
        }
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uModelMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        if (arg0.isEnabled(EffectType.field_5460) || (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && (arg0.isEnabled(EffectType.field_5457) || arg0.isEnabled(EffectType.field_5458)))) {
            var1.push(ShaderElement.field_5486);
        }
        if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460)) {
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING) || arg0.isEnabled(EffectType.field_5457)) {
                var1.push(ShaderElement.field_5491);
            }
            if (arg0.isEnabled(EffectType.field_5457) && !arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1.push(ShaderElement.field_5490);
                var1.push(ShaderElement.field_5492);
                var1.push(ShaderElement.field_5493);
            }
        }
        if (arg0.isEnabled(EffectType.field_5468)) {
            var1.push(ShaderElement.field_5544);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.field_5496);
        }
        if (arg0.isEnabled(EffectType.field_5463)) {
            var1.push(ShaderElement.uBoneTransforms);
            if (arg0.isEnabled(EffectType.field_5468)) {
                var1.push(ShaderElement.uLabelDeltas);
            }
        }
        if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && !arg0.isEnabled(EffectType.field_5460) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1.push(ShaderElement.uSunlightViewMatrix);
        }
        if (arg0.isEnabled(EffectType.field_5465)) {
            var1.push(ShaderElement.field_5532);
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.field_5508);
            var1.push(ShaderElement.field_5509);
            var1.push(ShaderElement.field_5510);
            var1.push(ShaderElement.field_5511);
            var1.push(ShaderElement.field_5512);
        }
        return var1;
    }
}
