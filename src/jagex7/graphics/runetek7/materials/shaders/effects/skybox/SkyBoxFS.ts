import type { EffectList } from '../../../../effects/EffectList';
import { class_183 } from '../../../../../../unidentified/class_183';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 789 obf: bootstrap.bll.a
// 789 obf: bootstrap.bll
export class SkyBoxFS {
    private constructor() {}

    // 789 obf: bootstrap.bll._mz
    static method_461(): string {
        {
            return '';
        }
    }

    // 789 obf: bootstrap.bll._nf
    static getSource(arg0: EffectList): string {
        let var1 = 'precision mediump float;\n\nvarying vec3 _ic;\nvarying vec3 _id;\n\n';
        if (arg0.isEnabled(EffectType.field_553)) {
            var1 += 'uniform vec3 _fi;\nuniform vec3 _p;\n';
        }
        var1 += 'uniform samplerCube _dp;\nuniform samplerCube _dr;\nuniform bool _dv;\nuniform bool _dw;\nuniform float _dt;\n';
        if (arg0.isEnabled(EffectType.field_553)) {
            var1 += class_183.method_462(arg0);
        }
        if (arg0.isEnabled(EffectType.field_553)) {
            var1 += class_183.method_464(arg0);
            var1 += class_183.method_465(arg0);
        }
        var1 +=
            '\nvoid main(void) {\n	vec3 _ie=normalize(_ic);\n	vec4 _if=textureCube(_dp,_ie,0.0);\n	vec4 _ih=textureCube(_dr,_ie,0.0);\n	if (!_dv) {\n		_if=vec4(_ih.xyz,0.0);\n	}\n	if (!_dw) {\n		_ih=vec4(_if.xyz,0.0);\n	}\n	vec4 _ij=mix(_if,_ih,_dt);\n';
        if (arg0.isEnabled(EffectType.field_553)) {
            var1 +=
                '	const vec3 _il=vec3(0.0, 1.0, 0.0);\n	vec3 _im=_id-_fi;\n	vec3 _in, _sp;\n	//Compute cosine between world up and world pos view vector.\n	//Subtracting 1.0 from the cosine gives us the sine (_nb.e. height).\n	float _ip=1.0-max(0.0, dot(_il, normalize(_im)));\n	_ip=max(0.0, pow(_ip, _cm.w));\n	ComputeInOutScattering(_im, length(_im), _p, _in, _sp);\n	vec3 _iq=_sv(_ij.xyz, _in, _sp)*_ip;\n	_ij.xyz=mix(_ij.xyz, _iq, _ip);\n';
        }
        var1 += '	gl_FragColor=_ij;\n';
        var1 += '}\n';
        return var1;
    }

    // 789 obf: bootstrap.bll._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_553)) {
            var1.push(ShaderElement.field_426);
            var1.push(ShaderElement.field_348);
        }
        var1.push(ShaderElement.field_398);
        var1.push(ShaderElement.field_399);
        var1.push(ShaderElement.field_401);
        var1.push(ShaderElement.field_402);
        var1.push(ShaderElement.field_400);
        if (arg0.isEnabled(EffectType.field_553)) {
            var1.push(ShaderElement.field_380);
            var1.push(ShaderElement.field_381);
            var1.push(ShaderElement.field_382);
            var1.push(ShaderElement.field_383);
            var1.push(ShaderElement.field_384);
        }
        return var1;
    }
}
