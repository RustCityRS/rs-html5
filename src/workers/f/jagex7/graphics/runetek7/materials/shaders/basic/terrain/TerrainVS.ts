import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { LightScatteringEffectShader } from '../../effects/lightscattering/LightScatteringEffectShader';

// 789 obf: f.ewt.a
// 789 obf: f.ewt
export class TerrainVS {
    private constructor() {}

    // 789 obf: f.ewt._oi
    static method_6309(): string {
        {
            return '';
        }
    }

    // 789 obf: f.ewt._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_8448)) {
            var1 += 'attribute vec3 _gx;\n';
            var1 += 'attribute vec3 _gz;\n';
            var1 += 'uniform mat4 _f;\n';
            var1 += 'uniform mat4 _d;\n';
            var1 += 'uniform mat4 _b;\n';
            if (arg0.isEnabled(EffectType.field_8445) || arg0.isEnabled(EffectType.field_8446)) {
                var1 += 'uniform mat3 _h;\n';
            }
            if (arg0.isEnabled(EffectType.field_8454)) {
                var1 += 'uniform float _ec;\n';
            }
            if (arg0.isEnabled(EffectType.field_8455)) {
                var1 += 'uniform float _ed;\n';
            }
            var1 += 'varying vec4 _lg;\n';
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _xz=_f*vec4(_gx,1.0);\n';
            if (arg0.isEnabled(EffectType.field_8454)) {
                var1 += '_xz.y=clamp(_xz.y,_ec,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_8455)) {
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
            if (arg0.isEnabled(EffectType.field_8456)) {
                var1 += 'attribute vec4 _ha;\n';
            }
            if (arg0.isEnabled(EffectType.field_8445) || arg0.isEnabled(EffectType.field_8446)) {
                var1 += 'attribute vec3 _gz;\n';
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += 'attribute vec4 _hi;\n';
                var1 += 'attribute vec4 _hm;\n';
                var1 += 'attribute vec4 _hp;\n';
                var1 += 'attribute vec3 _hf;\n';
            }
            if (arg0.isEnabled(EffectType.field_8449)) {
                var1 += 'attribute vec4 _hu;\n';
            }
            if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'uniform vec3 _ez;\n';
                var1 += 'uniform vec3 _n;\n';
            }
            var1 += 'uniform mat4 _f;\n';
            var1 += 'uniform mat4 _d;\n';
            var1 += 'uniform mat4 _b;\n';
            if (arg0.isEnabled(EffectType.field_8445) || arg0.isEnabled(EffectType.field_8446)) {
                var1 += 'uniform mat3 _h;\n';
            }
            if (arg0.isEnabled(EffectType.field_8456)) {
                var1 += 'uniform vec4 _fa;\n';
            }
            if (arg0.isEnabled(EffectType.field_8454)) {
                var1 += 'uniform float _ec;\n';
            }
            if (arg0.isEnabled(EffectType.field_8455)) {
                var1 += 'uniform float _ed;\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += LightScatteringEffectShader.buildVSUniforms(arg0);
            }
            if (arg0.isEnabled(EffectType.field_8456)) {
                var1 += 'varying vec4 _jg;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_8446)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += 'varying mat4 _le;\n';
            }
            if (arg0.isEnabled(EffectType.field_8449)) {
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
            if (arg0.isEnabled(EffectType.field_8446)) {
                var1 += '_lg=_h*_gz;\n';
                var1 += '_ya.xyz=_xz.xyz;\n';
            }
            if (arg0.isEnabled(EffectType.field_8456)) {
                var1 += '_jg=_ha;\n';
                var1 += '_jg+=_fa;\n';
            }
            if (arg0.isEnabled(EffectType.field_8454)) {
                var1 += '_xz.y=clamp(_xz.y,_ec,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_8455)) {
                var1 += '_xz.y=clamp(_xz.y,-999999.99,_ed);\n';
            }
            var1 += 'gl_Position=_b*_d*_xz;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += '_le=mat4(_hi,_hm,_hp,vec4(_hf,0));\n';
            }
            if (arg0.isEnabled(EffectType.field_8449)) {
                var1 += '_qu=_hu/256.0;\n';
            }
            if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'vec3 _io=_ya.xyz-_ez;\n';
                var1 += 'ComputeInOutScattering(_io, length(_io), _n, _zt, _zv);\n';
            }
            if (arg0.isEnabled(EffectType.field_8457)) {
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

    // 789 obf: f.ewt._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.aVertexPosition);
        if (!arg0.isEnabled(EffectType.field_8448) && arg0.isEnabled(EffectType.field_8456)) {
            var1.push(ShaderElement.field_8428);
        }
        if (arg0.isEnabled(EffectType.field_8448) || arg0.isEnabled(EffectType.field_8445) || arg0.isEnabled(EffectType.field_8446)) {
            var1.push(ShaderElement.field_8427);
        }
        if (!arg0.isEnabled(EffectType.field_8448)) {
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.push(ShaderElement.uTextureAtlas);
                var1.push(ShaderElement.field_8434);
                var1.push(ShaderElement.field_8436);
                var1.push(ShaderElement.field_8431);
            }
            if (arg0.isEnabled(EffectType.field_8449)) {
                var1.push(ShaderElement.field_8440);
            }
        }
        if (!arg0.isEnabled(EffectType.field_8448) && !arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.uCameraPosition);
            var1.push(ShaderElement.field_8345);
        }
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uModelMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        if (arg0.isEnabled(EffectType.field_8448) || arg0.isEnabled(EffectType.field_8445) || arg0.isEnabled(EffectType.field_8446)) {
            var1.push(ShaderElement.field_8340);
        }
        if (!arg0.isEnabled(EffectType.field_8448) && arg0.isEnabled(EffectType.field_8456)) {
            var1.push(ShaderElement.field_8397);
        }
        if (arg0.isEnabled(EffectType.field_8454)) {
            var1.push(ShaderElement.field_8383);
        }
        if (arg0.isEnabled(EffectType.field_8455)) {
            var1.push(ShaderElement.field_8384);
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.field_8361);
            var1.push(ShaderElement.field_8362);
            var1.push(ShaderElement.field_8363);
            var1.push(ShaderElement.field_8364);
            var1.push(ShaderElement.field_8365);
        }
        return var1;
    }
}
