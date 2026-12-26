import type { EffectList } from '../../../../effects/EffectList';
import { class_89 } from '../../../../../../unidentified/class_89';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 854 obf: bootstrap.ju.a
// 854 obf: bootstrap.ju
export class SkyBoxFS {
    private constructor() {}

    // 854 obf: bootstrap.ju._nk
    static method_241(): string {
        {
            return '';
        }
    }

    // 854 obf: bootstrap.ju._no
    static getSource(arg0: EffectList): string {
        let var1 = 'precision mediump float;\n\nvarying vec3 _ic;\n\n';
        if (arg0.isEnabled(EffectType.field_100)) {
            var1 += 'varying vec3 _id;\nuniform vec3 _fb;\nuniform vec3 _n;\n';
        }
        var1 += 'uniform samplerCube _dl;\nuniform samplerCube _dn;\nuniform bool _dr;\nuniform bool _ds;\nuniform float _dp;\n';
        if (arg0.isEnabled(EffectType.field_100)) {
            var1 += class_89.method_237(arg0);
        }
        if (arg0.isEnabled(EffectType.field_100)) {
            var1 += class_89.method_239(arg0);
            var1 += class_89.method_240(arg0);
        }
        var1 +=
            '\nvoid main(void) {\n	vec3 _if=normalize(_ic);\n	vec4 _ih=textureCube(_dl,_if,0.0);\n	vec4 _ii=textureCube(_dn,_if,0.0);\n	if (!_dr) {\n		_ih=vec4(_ii.xyz,0.0);\n	}\n	if (!_ds) {\n		_ii=vec4(_ih.xyz,0.0);\n	}\n	vec4 _ik=mix(_ih,_ii,_dp);\n';
        if (arg0.isEnabled(EffectType.field_100)) {
            var1 +=
                '	const vec3 _im=vec3(0.0, 1.0, 0.0);\n	vec3 _io=_id-_fb;\n	vec3 _ip, _sq;\n	//Compute cosine between world up and world pos view vector.\n	//Subtracting 1.0 from the cosine gives us the sine (_nb.e. height).\n	float _ir=1.0-max(0.0, dot(_im, normalize(_io)));\n	_ir=max(0.0, pow(_ir, _ch.w));\n	ComputeInOutScattering(_io, length(_io), _n, _ip, _sq);\n	vec3 _is=_sv(_ik.xyz, _ip, _sq)*_ir;\n	_ik.xyz=mix(_ik.xyz, _is, _ir);\n';
        }
        var1 += '	gl_FragColor=_ik;\n';
        var1 += '}\n';
        return var1;
    }

    // 854 obf: bootstrap.ju._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_100)) {
            var1.push(ShaderElement.field_187);
            var1.push(ShaderElement.field_109);
        }
        var1.push(ShaderElement.field_159);
        var1.push(ShaderElement.field_160);
        var1.push(ShaderElement.field_162);
        var1.push(ShaderElement.field_163);
        var1.push(ShaderElement.field_161);
        if (arg0.isEnabled(EffectType.field_100)) {
            var1.push(ShaderElement.field_141);
            var1.push(ShaderElement.field_142);
            var1.push(ShaderElement.field_143);
            var1.push(ShaderElement.field_144);
            var1.push(ShaderElement.field_145);
        }
        return var1;
    }
}
