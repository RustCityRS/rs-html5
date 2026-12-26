import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { LightScatteringEffectShader } from '../lightscattering/LightScatteringEffectShader';

// 822 obf: e.ejd.a
// 822 obf: e.ejd
export class SkyBoxFS {
    private constructor() {}

    // 822 obf: e.ejd._oi
    static method_5469(): string {
        {
            return '';
        }
    }

    // 822 obf: e.ejd._om
    static getSource(arg0: EffectList): string {
        let var1 = 'precision mediump float;\n\nvarying vec3 _ii;\n\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += 'varying vec3 _ik;\nuniform vec3 _fh;\nuniform vec3 _n;\n';
        }
        var1 += 'uniform samplerCube _do;\nuniform samplerCube _dq;\nuniform bool _du;\nuniform bool _dw;\nuniform float _ds;\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVSUniforms(arg0);
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVSFunctions(arg0);
            var1 += LightScatteringEffectShader.buildFSFunctions(arg0);
        }
        var1 +=
            '\nvoid main(void) {\n	vec3 _il=normalize(_ii);\n	vec4 _in=textureCube(_do,_il,0.0);\n	vec4 _ip=textureCube(_dq,_il,0.0);\n	if (!_du) {\n		_in=vec4(_ip.xyz,0.0);\n	}\n	if (!_dw) {\n		_ip=vec4(_in.xyz,0.0);\n	}\n	vec4 _ir=mix(_in,_ip,_ds);\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 +=
                '	const vec3 _it=vec3(0.0, 1.0, 0.0);\n	vec3 _iv=_ik-_fh;\n	vec3 _ix, _bbm;\n	//Compute cosine between world up and world pos view vector.\n	//Subtracting 1.0 from the cosine gives us the sine (_su.e. height).\n	float _iz=1.0-max(0.0, dot(_it, normalize(_iv)));\n	_iz=max(0.0, pow(_iz, _cm.w));\n	ComputeInOutScattering(_iv, length(_iv), _n, _ix, _bbm);\n	vec3 _jb=_bbs(_ir.xyz, _ix, _bbm)*_iz;\n	_ir.xyz=mix(_ir.xyz, _jb, _iz);\n';
        }
        var1 += '	gl_FragColor=_ir;\n';
        var1 += '}\n';
        return var1;
    }

    // 822 obf: e.ejd._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.uCameraPosition);
            var1.push(ShaderElement.field_7243);
        }
        var1.push(ShaderElement.field_7272);
        var1.push(ShaderElement.field_7273);
        var1.push(ShaderElement.field_7275);
        var1.push(ShaderElement._internal_eat);
        var1.push(ShaderElement.field_7274);
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1.push(ShaderElement.field_7260);
            var1.push(ShaderElement.field_7261);
            var1.push(ShaderElement.field_7262);
            var1.push(ShaderElement.field_7263);
            var1.push(ShaderElement.field_7264);
        }
        return var1;
    }
}
