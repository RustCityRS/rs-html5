import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { LightScatteringEffectShader } from '../lightscattering/LightScatteringEffectShader';

// 858 obf: bootstrap.ql.a
// 858 obf: bootstrap.ql
export class SkyBoxFS {
    private constructor() {}

    // 858 obf: bootstrap.ql._mz
    static method_86(): string {
        {
            return '';
        }
    }

    // 858 obf: bootstrap.ql._nc
    static getSource(arg0: EffectList): string {
        let var1 = 'precision mediump float;\n\nvarying vec3 _iq;\n\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += 'varying vec3 _ir;\nuniform vec3 _fm;\nuniform vec3 _o;\n';
        }
        var1 += 'uniform samplerCube _dt;\nuniform samplerCube _du;\nuniform bool _dx;\nuniform bool _dz;\nuniform float _dw;\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVSUniforms(arg0);
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVSFunctions(arg0);
            var1 += LightScatteringEffectShader.buildFSFunctions(arg0);
        }
        var1 +=
            '\nvoid main(void) {\n	vec3 _it=normalize(_iq);\n	vec4 _iu=textureCube(_dt,_it,0.0);\n	vec4 _iw=textureCube(_du,_it,0.0);\n	if (!_dx) {\n		_iu=vec4(_iw.xyz,0.0);\n	}\n	if (!_dz) {\n		_iw=vec4(_iu.xyz,0.0);\n	}\n	vec4 _ix=mix(_iu,_iw,_dw);\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 +=
                '	const vec3 _iy=vec3(0.0, 1.0, 0.0);\n	vec3 _iz=_ir-_fm;\n	vec3 _ja, _sm;\n	//Compute cosine between world up and world pos view vector.\n	//Subtracting 1.0 from the cosine gives us the sine (_nh.e. height).\n	float _jc=1.0-max(0.0, dot(_iy, normalize(_iz)));\n	_jc=max(0.0, pow(_jc, _cp.w));\n	ComputeInOutScattering(_iz, length(_iz), _o, _ja, _sm);\n	vec3 _je=_ss(_ix.xyz, _ja, _sm)*_jc;\n	_ix.xyz=mix(_ix.xyz, _je, _jc);\n';
        }
        var1 += '	gl_FragColor=_ix;\n';
        var1 += '}\n';
        return var1;
    }

    // 858 obf: bootstrap.ql._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.uCameraPosition);
            var1.push(ShaderElement.field_105);
        }
        var1.push(ShaderElement.field_134);
        var1.push(ShaderElement.field_135);
        var1.push(ShaderElement.field_137);
        var1.push(ShaderElement.field_138);
        var1.push(ShaderElement.field_136);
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
