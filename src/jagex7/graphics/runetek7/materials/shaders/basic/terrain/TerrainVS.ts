import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { LightScatteringEffectShader } from '../../effects/lightscattering/LightScatteringEffectShader';

// 858 obf: bootstrap.zg.a
// 858 obf: bootstrap.zg
export class TerrainVS {
    private constructor() {}

    // 858 obf: bootstrap.zg._mz
    static method_86(): string {
        {
            return '';
        }
    }

    // 858 obf: bootstrap.zg._nc
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_209)) {
            var1 += 'attribute vec3 _hl;\n';
            var1 += 'attribute vec3 _hn;\n';
            var1 += 'uniform mat4 _e;\n';
            var1 += 'uniform mat4 _d;\n';
            var1 += 'uniform mat4 _c;\n';
            if (arg0.isEnabled(EffectType.field_206) || arg0.isEnabled(EffectType.field_207)) {
                var1 += 'uniform mat3 _f;\n';
            }
            if (arg0.isEnabled(EffectType.field_215)) {
                var1 += 'uniform float _eo;\n';
            }
            if (arg0.isEnabled(EffectType.field_216)) {
                var1 += 'uniform float _eq;\n';
            }
            var1 += 'varying vec4 _lc;\n';
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _pt=_e*vec4(_hl,1.0);\n';
            if (arg0.isEnabled(EffectType.field_215)) {
                var1 += '_pt.y=clamp(_pt.y,_eo,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_216)) {
                var1 += '_pt.y=clamp(_pt.y,-999999.99,_eq);\n';
            }
            var1 += '_pt=_c*_d*_pt;\n';
            var1 += '_lc.xyz=_f*_hn;\n';
            var1 += '_lc=_d*_lc;\n';
            var1 += '_lc.w=_pt.z/_pt.w;\n';
            var1 += 'gl_Position=_pt;\n';
            var1 += '}\n';
        } else {
            var1 += 'attribute vec3 _hl;\n';
            if (arg0.isEnabled(EffectType.field_217)) {
                var1 += 'attribute vec4 _ho;\n';
            }
            if (arg0.isEnabled(EffectType.field_206) || arg0.isEnabled(EffectType.field_207)) {
                var1 += 'attribute vec3 _hn;\n';
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += 'attribute vec4 _hx;\n';
                var1 += 'attribute vec4 _ib;\n';
                var1 += 'attribute vec4 _ie;\n';
                var1 += 'attribute vec3 _hu;\n';
            }
            if (arg0.isEnabled(EffectType.field_210)) {
                var1 += 'attribute vec4 _ik;\n';
            }
            if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'uniform vec3 _fm;\n';
                var1 += 'uniform vec3 _o;\n';
            }
            var1 += 'uniform mat4 _e;\n';
            var1 += 'uniform mat4 _d;\n';
            var1 += 'uniform mat4 _c;\n';
            if (arg0.isEnabled(EffectType.field_206) || arg0.isEnabled(EffectType.field_207)) {
                var1 += 'uniform mat3 _f;\n';
            }
            if (arg0.isEnabled(EffectType.field_217)) {
                var1 += 'uniform vec4 _fo;\n';
            }
            if (arg0.isEnabled(EffectType.field_215)) {
                var1 += 'uniform float _eo;\n';
            }
            if (arg0.isEnabled(EffectType.field_216)) {
                var1 += 'uniform float _eq;\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += LightScatteringEffectShader.buildVSUniforms(arg0);
            }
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
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += LightScatteringEffectShader.buildVSFunctions(arg0);
            }
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _pt=_e*vec4(_hl,1.0);\n';
            if (arg0.isEnabled(EffectType.field_207)) {
                var1 += '_lc=_f*_hn;\n';
                var1 += '_pw.xyz=_pt.xyz;\n';
            }
            if (arg0.isEnabled(EffectType.field_217)) {
                var1 += '_la=_ho;\n';
                var1 += '_la+=_fo;\n';
            }
            if (arg0.isEnabled(EffectType.field_215)) {
                var1 += '_pt.y=clamp(_pt.y,_eo,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_216)) {
                var1 += '_pt.y=clamp(_pt.y,-999999.99,_eq);\n';
            }
            var1 += 'gl_Position=_c*_d*_pt;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += '_lb=mat4(_hx,_ib,_ie,vec4(_hu,0));\n';
            }
            if (arg0.isEnabled(EffectType.field_210)) {
                var1 += '_pv=_ik/256.0;\n';
            }
            if (!arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'vec3 _iz=_pw.xyz-_fm;\n';
                var1 += 'ComputeInOutScattering(_iz, length(_iz), _o, _rk, _rl);\n';
            }
            if (arg0.isEnabled(EffectType.field_218)) {
                var1 += 'const float _pn=-1.0;\n';
                var1 += 'gl_Position.z=max(_pn, gl_Position.z);\n';
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += 'float _py=length(_d*_pt);\n';
                var1 += '_pw.w=_py;\n';
            }
            var1 += '}\n';
        }
        return var1;
    }

    // 858 obf: bootstrap.zg._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.aVertexPosition);
        if (!arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.field_217)) {
            var1.push(ShaderElement.field_189);
        }
        if (arg0.isEnabled(EffectType.field_209) || arg0.isEnabled(EffectType.field_206) || arg0.isEnabled(EffectType.field_207)) {
            var1.push(ShaderElement.field_188);
        }
        if (!arg0.isEnabled(EffectType.field_209)) {
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.push(ShaderElement.uTextureAtlas);
                var1.push(ShaderElement.field_195);
                var1.push(ShaderElement.field_197);
                var1.push(ShaderElement.field_192);
            }
            if (arg0.isEnabled(EffectType.field_210)) {
                var1.push(ShaderElement.field_201);
            }
        }
        if (!arg0.isEnabled(EffectType.field_209) && !arg0.isEnabled(EffectType.field_223) && !arg0.isEnabled(EffectType.field_218) && arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.uCameraPosition);
            var1.push(ShaderElement.field_105);
        }
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uModelMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        if (arg0.isEnabled(EffectType.field_209) || arg0.isEnabled(EffectType.field_206) || arg0.isEnabled(EffectType.field_207)) {
            var1.push(ShaderElement.field_100);
        }
        if (!arg0.isEnabled(EffectType.field_209) && arg0.isEnabled(EffectType.field_217)) {
            var1.push(ShaderElement.field_158);
        }
        if (arg0.isEnabled(EffectType.field_215)) {
            var1.push(ShaderElement.field_144);
        }
        if (arg0.isEnabled(EffectType.field_216)) {
            var1.push(ShaderElement.field_145);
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
