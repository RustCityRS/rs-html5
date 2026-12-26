import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { LightScatteringEffectShader } from '../lightscattering/LightScatteringEffectShader';

// 822 obf: g.fbs.a
// 822 obf: g.fbs
export class SkyBoxFS {
    private constructor() {}

    // 822 obf: g.fbs._oi
    static method_6464(): string {
        {
            return '';
        }
    }

    // 822 obf: g.fbs._om
    static getSource(arg0: EffectList): string {
        let var1 = 'precision mediump float;\n\nvarying vec3 _id;\n\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += 'varying vec3 _ie;\nuniform vec3 _ez;\nuniform vec3 _n;\n';
        }
        var1 += 'uniform samplerCube _dl;\nuniform samplerCube _dn;\nuniform bool _dr;\nuniform bool _ds;\nuniform float _dp;\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVSUniforms(arg0);
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVSFunctions(arg0);
            var1 += LightScatteringEffectShader.buildFSFunctions(arg0);
        }
        var1 +=
            '\nvoid main(void) {\n	vec3 _if=normalize(_id);\n	vec4 _ig=textureCube(_dl,_if,0.0);\n	vec4 _ii=textureCube(_dn,_if,0.0);\n	if (!_dr) {\n		_ig=vec4(_ii.xyz,0.0);\n	}\n	if (!_ds) {\n		_ii=vec4(_ig.xyz,0.0);\n	}\n	vec4 _ik=mix(_ig,_ii,_dp);\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 +=
                '	const vec3 _im=vec3(0.0, 1.0, 0.0);\n	vec3 _io=_ie-_ez;\n	vec3 _iq, _baz;\n	//Compute cosine between world up and world pos view vector.\n	//Subtracting 1.0 from the cosine gives us the sine (_sd.e. height).\n	float _is=1.0-max(0.0, dot(_im, normalize(_io)));\n	_is=max(0.0, pow(_is, _cj.w));\n	ComputeInOutScattering(_io, length(_io), _n, _iq, _baz);\n	vec3 _iu=_bbf(_ik.xyz, _iq, _baz)*_is;\n	_ik.xyz=mix(_ik.xyz, _iu, _is);\n';
        }
        var1 += '	gl_FragColor=_ik;\n';
        var1 += '}\n';
        return var1;
    }

    // 822 obf: g.fbs._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.uCameraPosition);
            var1.push(ShaderElement.field_8572);
        }
        var1.push(ShaderElement.field_8601);
        var1.push(ShaderElement.field_8602);
        var1.push(ShaderElement.field_8604);
        var1.push(ShaderElement._internal_eat);
        var1.push(ShaderElement.field_8603);
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.field_8589);
            var1.push(ShaderElement.field_8590);
            var1.push(ShaderElement.field_8591);
            var1.push(ShaderElement.field_8592);
            var1.push(ShaderElement.field_8593);
        }
        return var1;
    }
}
