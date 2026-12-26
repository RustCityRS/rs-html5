import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { LightScatteringEffectShader } from '../../effects/lightscattering/LightScatteringEffectShader';

// 858 obf: f.doy.a
// 858 obf: f.doy
export class TerrainVS {
    private constructor() {}

    // 858 obf: f.doy._oi
    static method_4264(): string {
        {
            return '';
        }
    }

    // 858 obf: f.doy._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_5460)) {
            var1 += 'attribute vec3 _he;\n';
            var1 += 'attribute vec3 _hf;\n';
            var1 += 'uniform mat4 _d;\n';
            var1 += 'uniform mat4 _c;\n';
            var1 += 'uniform mat4 _b;\n';
            if (arg0.isEnabled(EffectType.field_5457) || arg0.isEnabled(EffectType.field_5458)) {
                var1 += 'uniform mat3 _e;\n';
            }
            if (arg0.isEnabled(EffectType.field_5466)) {
                var1 += 'uniform float _el;\n';
            }
            if (arg0.isEnabled(EffectType.field_5467)) {
                var1 += 'uniform float _em;\n';
            }
            var1 += 'varying vec4 _lp;\n';
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _yp=_d*vec4(_he,1.0);\n';
            if (arg0.isEnabled(EffectType.field_5466)) {
                var1 += '_yp.y=clamp(_yp.y,_el,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_5467)) {
                var1 += '_yp.y=clamp(_yp.y,-999999.99,_em);\n';
            }
            var1 += '_yp=_b*_c*_yp;\n';
            var1 += '_lp.xyz=_e*_hf;\n';
            var1 += '_lp=_c*_lp;\n';
            var1 += '_lp.w=_yp.z/_yp.w;\n';
            var1 += 'gl_Position=_yp;\n';
            var1 += '}\n';
        } else {
            var1 += 'attribute vec3 _he;\n';
            if (arg0.isEnabled(EffectType.field_5468)) {
                var1 += 'attribute vec4 _hg;\n';
            }
            if (arg0.isEnabled(EffectType.field_5457) || arg0.isEnabled(EffectType.field_5458)) {
                var1 += 'attribute vec3 _hf;\n';
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += 'attribute vec4 _hp;\n';
                var1 += 'attribute vec4 _hr;\n';
                var1 += 'attribute vec4 _hu;\n';
                var1 += 'attribute vec3 _hl;\n';
            }
            if (arg0.isEnabled(EffectType.field_5461)) {
                var1 += 'attribute vec4 _ia;\n';
            }
            if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'uniform vec3 _fh;\n';
                var1 += 'uniform vec3 _n;\n';
            }
            var1 += 'uniform mat4 _d;\n';
            var1 += 'uniform mat4 _c;\n';
            var1 += 'uniform mat4 _b;\n';
            if (arg0.isEnabled(EffectType.field_5457) || arg0.isEnabled(EffectType.field_5458)) {
                var1 += 'uniform mat3 _e;\n';
            }
            if (arg0.isEnabled(EffectType.field_5468)) {
                var1 += 'uniform vec4 _fi;\n';
            }
            if (arg0.isEnabled(EffectType.field_5466)) {
                var1 += 'uniform float _el;\n';
            }
            if (arg0.isEnabled(EffectType.field_5467)) {
                var1 += 'uniform float _em;\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += LightScatteringEffectShader.buildVSUniforms(arg0);
            }
            if (arg0.isEnabled(EffectType.field_5468)) {
                var1 += 'varying vec4 _jn;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_5458)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += 'varying mat4 _lo;\n';
            }
            if (arg0.isEnabled(EffectType.field_5461)) {
                var1 += 'varying vec4 _rh;\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += LightScatteringEffectShader.buildVaryings(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _lp;\n';
                var1 += 'varying vec4 _yr;\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += LightScatteringEffectShader.buildVSFunctions(arg0);
            }
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _yp=_d*vec4(_he,1.0);\n';
            if (arg0.isEnabled(EffectType.field_5458)) {
                var1 += '_lp=_e*_hf;\n';
                var1 += '_yr.xyz=_yp.xyz;\n';
            }
            if (arg0.isEnabled(EffectType.field_5468)) {
                var1 += '_jn=_hg;\n';
                var1 += '_jn+=_fi;\n';
            }
            if (arg0.isEnabled(EffectType.field_5466)) {
                var1 += '_yp.y=clamp(_yp.y,_el,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_5467)) {
                var1 += '_yp.y=clamp(_yp.y,-999999.99,_em);\n';
            }
            var1 += 'gl_Position=_b*_c*_yp;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += '_lo=mat4(_hp,_hr,_hu,vec4(_hl,0));\n';
            }
            if (arg0.isEnabled(EffectType.field_5461)) {
                var1 += '_rh=_ia/256.0;\n';
            }
            if (!arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'vec3 _iv=_yr.xyz-_fh;\n';
                var1 += 'ComputeInOutScattering(_iv, length(_iv), _n, _bal, _bam);\n';
            }
            if (arg0.isEnabled(EffectType.field_5469)) {
                var1 += 'const float _wz=-1.0;\n';
                var1 += 'gl_Position.z=max(_wz, gl_Position.z);\n';
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += 'float _ys=length(_c*_yp);\n';
                var1 += '_yr.w=_ys;\n';
            }
            var1 += '}\n';
        }
        return var1;
    }

    // 858 obf: f.doy._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.aVertexPosition);
        if (!arg0.isEnabled(EffectType.field_5460) && arg0.isEnabled(EffectType.field_5468)) {
            var1.push(ShaderElement.field_5575);
        }
        if (arg0.isEnabled(EffectType.field_5460) || arg0.isEnabled(EffectType.field_5457) || arg0.isEnabled(EffectType.field_5458)) {
            var1.push(ShaderElement.field_5574);
        }
        if (!arg0.isEnabled(EffectType.field_5460)) {
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.push(ShaderElement.uTextureAtlas);
                var1.push(ShaderElement.field_5581);
                var1.push(ShaderElement.field_5583);
                var1.push(ShaderElement.field_5578);
            }
            if (arg0.isEnabled(EffectType.field_5461)) {
                var1.push(ShaderElement.field_5587);
            }
        }
        if (!arg0.isEnabled(EffectType.field_5460) && !arg0.isEnabled(EffectType.field_5474) && !arg0.isEnabled(EffectType.field_5469) && arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.uCameraPosition);
            var1.push(ShaderElement.field_5491);
        }
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uModelMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        if (arg0.isEnabled(EffectType.field_5460) || arg0.isEnabled(EffectType.field_5457) || arg0.isEnabled(EffectType.field_5458)) {
            var1.push(ShaderElement.field_5486);
        }
        if (!arg0.isEnabled(EffectType.field_5460) && arg0.isEnabled(EffectType.field_5468)) {
            var1.push(ShaderElement.field_5544);
        }
        if (arg0.isEnabled(EffectType.field_5466)) {
            var1.push(ShaderElement.field_5530);
        }
        if (arg0.isEnabled(EffectType.field_5467)) {
            var1.push(ShaderElement.field_5531);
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
