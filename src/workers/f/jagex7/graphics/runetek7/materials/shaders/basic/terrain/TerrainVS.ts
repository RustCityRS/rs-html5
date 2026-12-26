import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { LightScatteringEffectShader } from '../../effects/lightscattering/LightScatteringEffectShader';

// 854 obf: f.doy.a
// 854 obf: f.doy
export class TerrainVS {
    private constructor() {}

    // 854 obf: f.doy._oi
    static method_5457(): string {
        {
            return '';
        }
    }

    // 854 obf: f.doy._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType._internal_nv)) {
            var1 += 'attribute vec3 _he;\n';
            var1 += 'attribute vec3 _hf;\n';
            var1 += 'uniform mat4 _d;\n';
            var1 += 'uniform mat4 _c;\n';
            var1 += 'uniform mat4 _b;\n';
            if (arg0.isEnabled(EffectType.field_7188) || arg0.isEnabled(EffectType.field_7189)) {
                var1 += 'uniform mat3 _e;\n';
            }
            if (arg0.isEnabled(EffectType.field_7196)) {
                var1 += 'uniform float _el;\n';
            }
            if (arg0.isEnabled(EffectType.field_7197)) {
                var1 += 'uniform float _em;\n';
            }
            var1 += 'varying vec4 _lp;\n';
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _yp=_d*vec4(_he,1.0);\n';
            if (arg0.isEnabled(EffectType.field_7196)) {
                var1 += '_yp.y=clamp(_yp.y,_el,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_7197)) {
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
            if (arg0.isEnabled(EffectType.field_7198)) {
                var1 += 'attribute vec4 _hg;\n';
            }
            if (arg0.isEnabled(EffectType.field_7188) || arg0.isEnabled(EffectType.field_7189)) {
                var1 += 'attribute vec3 _hf;\n';
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += 'attribute vec4 _hp;\n';
                var1 += 'attribute vec4 _hr;\n';
                var1 += 'attribute vec4 _hu;\n';
                var1 += 'attribute vec3 _hl;\n';
            }
            if (arg0.isEnabled(EffectType.field_7191)) {
                var1 += 'attribute vec4 _ia;\n';
            }
            if (!arg0.isEnabled(EffectType.field_7204) && !arg0.isEnabled(EffectType.field_7199) && arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'uniform vec3 _fh;\n';
                var1 += 'uniform vec3 _n;\n';
            }
            var1 += 'uniform mat4 _d;\n';
            var1 += 'uniform mat4 _c;\n';
            var1 += 'uniform mat4 _b;\n';
            if (arg0.isEnabled(EffectType.field_7188) || arg0.isEnabled(EffectType.field_7189)) {
                var1 += 'uniform mat3 _e;\n';
            }
            if (arg0.isEnabled(EffectType.field_7198)) {
                var1 += 'uniform vec4 _fi;\n';
            }
            if (arg0.isEnabled(EffectType.field_7196)) {
                var1 += 'uniform float _el;\n';
            }
            if (arg0.isEnabled(EffectType.field_7197)) {
                var1 += 'uniform float _em;\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += LightScatteringEffectShader.buildVSUniforms(arg0);
            }
            if (arg0.isEnabled(EffectType.field_7198)) {
                var1 += 'varying vec4 _jn;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_7189)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += 'varying mat4 _lo;\n';
            }
            if (arg0.isEnabled(EffectType.field_7191)) {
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
            if (arg0.isEnabled(EffectType.field_7189)) {
                var1 += '_lp=_e*_hf;\n';
                var1 += '_yr.xyz=_yp.xyz;\n';
            }
            if (arg0.isEnabled(EffectType.field_7198)) {
                var1 += '_jn=_hg;\n';
                var1 += '_jn+=_fi;\n';
            }
            if (arg0.isEnabled(EffectType.field_7196)) {
                var1 += '_yp.y=clamp(_yp.y,_el,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_7197)) {
                var1 += '_yp.y=clamp(_yp.y,-999999.99,_em);\n';
            }
            var1 += 'gl_Position=_b*_c*_yp;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += '_lo=mat4(_hp,_hr,_hu,vec4(_hl,0));\n';
            }
            if (arg0.isEnabled(EffectType.field_7191)) {
                var1 += '_rh=_ia/256.0;\n';
            }
            if (!arg0.isEnabled(EffectType.field_7204) && !arg0.isEnabled(EffectType.field_7199) && arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'vec3 _iv=_yr.xyz-_fh;\n';
                var1 += 'ComputeInOutScattering(_iv, length(_iv), _n, _bal, _bam);\n';
            }
            if (arg0.isEnabled(EffectType.field_7199)) {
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

    // 854 obf: f.doy._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.aVertexPosition);
        if (!arg0.isEnabled(EffectType._internal_nv) && arg0.isEnabled(EffectType.field_7198)) {
            var1.push(ShaderElement.field_7304);
        }
        if (arg0.isEnabled(EffectType._internal_nv) || arg0.isEnabled(EffectType.field_7188) || arg0.isEnabled(EffectType.field_7189)) {
            var1.push(ShaderElement.field_7303);
        }
        if (!arg0.isEnabled(EffectType._internal_nv)) {
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.push(ShaderElement.uTextureAtlas);
                var1.push(ShaderElement.field_7310);
                var1.push(ShaderElement.field_7312);
                var1.push(ShaderElement.field_7307);
            }
            if (arg0.isEnabled(EffectType.field_7191)) {
                var1.push(ShaderElement.field_7316);
            }
        }
        if (!arg0.isEnabled(EffectType._internal_nv) && !arg0.isEnabled(EffectType.field_7204) && !arg0.isEnabled(EffectType.field_7199) && arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.uCameraPosition);
            var1.push(ShaderElement.field_7221);
        }
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uModelMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        if (arg0.isEnabled(EffectType._internal_nv) || arg0.isEnabled(EffectType.field_7188) || arg0.isEnabled(EffectType.field_7189)) {
            var1.push(ShaderElement.field_7216);
        }
        if (!arg0.isEnabled(EffectType._internal_nv) && arg0.isEnabled(EffectType.field_7198)) {
            var1.push(ShaderElement.field_7273);
        }
        if (arg0.isEnabled(EffectType.field_7196)) {
            var1.push(ShaderElement.field_7259);
        }
        if (arg0.isEnabled(EffectType.field_7197)) {
            var1.push(ShaderElement.field_7260);
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.field_7237);
            var1.push(ShaderElement.field_7238);
            var1.push(ShaderElement.field_7239);
            var1.push(ShaderElement.field_7240);
            var1.push(ShaderElement.field_7241);
        }
        return var1;
    }
}
