import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { LightScatteringEffectShader } from '../../effects/lightscattering/LightScatteringEffectShader';

// 854 obf: g.ewt.a
// 854 obf: g.ewt
export class TerrainVS {
    private constructor() {}

    // 854 obf: g.ewt._oi
    static method_6448(): string {
        {
            return '';
        }
    }

    // 854 obf: g.ewt._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_8655)) {
            var1 += 'attribute vec3 _gx;\n';
            var1 += 'attribute vec3 _gz;\n';
            var1 += 'uniform mat4 _f;\n';
            var1 += 'uniform mat4 _d;\n';
            var1 += 'uniform mat4 _b;\n';
            if (arg0.isEnabled(EffectType.field_8652) || arg0.isEnabled(EffectType.field_8653)) {
                var1 += 'uniform mat3 _h;\n';
            }
            if (arg0.isEnabled(EffectType.field_8661)) {
                var1 += 'uniform float _ec;\n';
            }
            if (arg0.isEnabled(EffectType.field_8662)) {
                var1 += 'uniform float _ed;\n';
            }
            var1 += 'varying vec4 _lg;\n';
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _xz=_f*vec4(_gx,1.0);\n';
            if (arg0.isEnabled(EffectType.field_8661)) {
                var1 += '_xz.y=clamp(_xz.y,_ec,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_8662)) {
                var1 += '_xz.y=clamp(_xz.y,-999999.99,_ed);\n';
            }
            var1 += '_xz=_b*_d*_xz;\n';
            var1 += '_lg.xyz=_h*_gz;\n';
            var1 += '_lg=_d*_lg;\n';
            var1 += '_lg.w=_xz.z/_xz.w;\n';
            var1 += 'gl_Position=_xz;\n';
            var1 += '}\n';
        } else {
            var1 += 'attribute vec3 _gx;\n';
            if (arg0.isEnabled(EffectType.field_8663)) {
                var1 += 'attribute vec4 _ha;\n';
            }
            if (arg0.isEnabled(EffectType.field_8652) || arg0.isEnabled(EffectType.field_8653)) {
                var1 += 'attribute vec3 _gz;\n';
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += 'attribute vec4 _hi;\n';
                var1 += 'attribute vec4 _hm;\n';
                var1 += 'attribute vec4 _hp;\n';
                var1 += 'attribute vec3 _hf;\n';
            }
            if (arg0.isEnabled(EffectType.field_8656)) {
                var1 += 'attribute vec4 _hu;\n';
            }
            if (!arg0.isEnabled(EffectType.field_8669) && !arg0.isEnabled(EffectType.field_8664) && arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'uniform vec3 _ez;\n';
                var1 += 'uniform vec3 _n;\n';
            }
            var1 += 'uniform mat4 _f;\n';
            var1 += 'uniform mat4 _d;\n';
            var1 += 'uniform mat4 _b;\n';
            if (arg0.isEnabled(EffectType.field_8652) || arg0.isEnabled(EffectType.field_8653)) {
                var1 += 'uniform mat3 _h;\n';
            }
            if (arg0.isEnabled(EffectType.field_8663)) {
                var1 += 'uniform vec4 _fa;\n';
            }
            if (arg0.isEnabled(EffectType.field_8661)) {
                var1 += 'uniform float _ec;\n';
            }
            if (arg0.isEnabled(EffectType.field_8662)) {
                var1 += 'uniform float _ed;\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += LightScatteringEffectShader.buildVSUniforms(arg0);
            }
            if (arg0.isEnabled(EffectType.field_8663)) {
                var1 += 'varying vec4 _jg;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_8653)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += 'varying mat4 _le;\n';
            }
            if (arg0.isEnabled(EffectType.field_8656)) {
                var1 += 'varying vec4 _qu;\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += LightScatteringEffectShader.buildVaryings(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _lg;\n';
                var1 += 'varying vec4 _ya;\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += LightScatteringEffectShader.buildVSFunctions(arg0);
            }
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _xz=_f*vec4(_gx,1.0);\n';
            if (arg0.isEnabled(EffectType.field_8653)) {
                var1 += '_lg=_h*_gz;\n';
                var1 += '_ya.xyz=_xz.xyz;\n';
            }
            if (arg0.isEnabled(EffectType.field_8663)) {
                var1 += '_jg=_ha;\n';
                var1 += '_jg+=_fa;\n';
            }
            if (arg0.isEnabled(EffectType.field_8661)) {
                var1 += '_xz.y=clamp(_xz.y,_ec,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_8662)) {
                var1 += '_xz.y=clamp(_xz.y,-999999.99,_ed);\n';
            }
            var1 += 'gl_Position=_b*_d*_xz;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += '_le=mat4(_hi,_hm,_hp,vec4(_hf,0));\n';
            }
            if (arg0.isEnabled(EffectType.field_8656)) {
                var1 += '_qu=_hu/256.0;\n';
            }
            if (!arg0.isEnabled(EffectType.field_8669) && !arg0.isEnabled(EffectType.field_8664) && arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'vec3 _io=_ya.xyz-_ez;\n';
                var1 += 'ComputeInOutScattering(_io, length(_io), _n, _zt, _zv);\n';
            }
            if (arg0.isEnabled(EffectType.field_8664)) {
                var1 += 'const float _wh=-1.0;\n';
                var1 += 'gl_Position.z=max(_wh, gl_Position.z);\n';
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += 'float _yb=length(_d*_xz);\n';
                var1 += '_ya.w=_yb;\n';
            }
            var1 += '}\n';
        }
        return var1;
    }

    // 854 obf: g.ewt._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.aVertexPosition);
        if (!arg0.isEnabled(EffectType.field_8655) && arg0.isEnabled(EffectType.field_8663)) {
            var1.push(ShaderElement.field_8635);
        }
        if (arg0.isEnabled(EffectType.field_8655) || arg0.isEnabled(EffectType.field_8652) || arg0.isEnabled(EffectType.field_8653)) {
            var1.push(ShaderElement.field_8634);
        }
        if (!arg0.isEnabled(EffectType.field_8655)) {
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.push(ShaderElement.uTextureAtlas);
                var1.push(ShaderElement.field_8641);
                var1.push(ShaderElement.field_8643);
                var1.push(ShaderElement.field_8638);
            }
            if (arg0.isEnabled(EffectType.field_8656)) {
                var1.push(ShaderElement.field_8647);
            }
        }
        if (!arg0.isEnabled(EffectType.field_8655) && !arg0.isEnabled(EffectType.field_8669) && !arg0.isEnabled(EffectType.field_8664) && arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.uCameraPosition);
            var1.push(ShaderElement.field_8552);
        }
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uModelMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        if (arg0.isEnabled(EffectType.field_8655) || arg0.isEnabled(EffectType.field_8652) || arg0.isEnabled(EffectType.field_8653)) {
            var1.push(ShaderElement.field_8547);
        }
        if (!arg0.isEnabled(EffectType.field_8655) && arg0.isEnabled(EffectType.field_8663)) {
            var1.push(ShaderElement.field_8604);
        }
        if (arg0.isEnabled(EffectType.field_8661)) {
            var1.push(ShaderElement.field_8590);
        }
        if (arg0.isEnabled(EffectType.field_8662)) {
            var1.push(ShaderElement.field_8591);
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.field_8568);
            var1.push(ShaderElement.field_8569);
            var1.push(ShaderElement.field_8570);
            var1.push(ShaderElement.field_8571);
            var1.push(ShaderElement.field_8572);
        }
        return var1;
    }
}
