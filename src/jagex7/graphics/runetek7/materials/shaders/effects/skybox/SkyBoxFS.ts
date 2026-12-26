import type { EffectList } from '../../../../effects/EffectList';
import { class_148 } from '../../../../../../unidentified/class_148';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 780 obf: bootstrap.brf.a
// 780 obf: bootstrap.brf
export class SkyBoxFS {
    private constructor() {}

    // 780 obf: bootstrap.brf._mp
    static method_135(): string {
        {
            return '';
        }
    }

    // 780 obf: bootstrap.brf._mq
    static getSource(arg0: EffectList): string {
        let var1 = 'precision mediump float;\n\nvarying vec3 _hv;\nvarying vec3 _hx;\n\n';
        if (arg0.isEnabled(EffectType.field_313)) {
            var1 += 'uniform vec3 _ez;\nuniform vec3 _p;\n';
        }
        var1 += 'uniform samplerCube _dj;\nuniform samplerCube _dk;\nuniform bool _dn;\nuniform bool _do;\nuniform float _dm;\n';
        if (arg0.isEnabled(EffectType.field_313)) {
            var1 += class_148.method_160(arg0);
        }
        if (arg0.isEnabled(EffectType.field_313)) {
            var1 += class_148.method_162(arg0);
            var1 += class_148.method_163(arg0);
        }
        var1 +=
            '\nvoid main(void) {\n	vec3 _hy=normalize(_hv);\n	vec4 _ia=textureCube(_dj,_hy,0.0);\n	vec4 _ic=textureCube(_dk,_hy,0.0);\n	if (!_dn) {\n		_ia=vec4(_ic.xyz,0.0);\n	}\n	if (!_do) {\n		_ic=vec4(_ia.xyz,0.0);\n	}\n	vec4 _id=mix(_ia,_ic,_dm);\n';
        if (arg0.isEnabled(EffectType.field_313)) {
            var1 +=
                '	const vec3 _ie=vec3(0.0, 1.0, 0.0);\n	vec3 _ig=_hx-_ez;\n	vec3 _ih, _rz;\n	//Compute cosine between world up and world pos view vector.\n	//Subtracting 1.0 from the cosine gives us the sine (_mt.e. height).\n	float _ij=1.0-max(0.0, dot(_ie, normalize(_ig)));\n	_ij=max(0.0, pow(_ij, _ch.w));\n	ComputeInOutScattering(_ig, length(_ig), _p, _ih, _rz);\n	vec3 _ik=_se(_id.xyz, _ih, _rz)*_ij;\n	_id.xyz=mix(_id.xyz, _ik, _ij);\n';
        }
        var1 += '	gl_FragColor=_id;\n';
        var1 += '}\n';
        return var1;
    }

    // 780 obf: bootstrap.brf._mu
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_313)) {
            var1.push(ShaderElement.field_149);
            var1.push(ShaderElement.field_71);
        }
        var1.push(ShaderElement.field_121);
        var1.push(ShaderElement.field_122);
        var1.push(ShaderElement.field_124);
        var1.push(ShaderElement.field_125);
        var1.push(ShaderElement.field_123);
        if (arg0.isEnabled(EffectType.field_313)) {
            var1.push(ShaderElement.field_103);
            var1.push(ShaderElement.field_104);
            var1.push(ShaderElement.field_105);
            var1.push(ShaderElement.field_106);
            var1.push(ShaderElement.field_107);
        }
        return var1;
    }
}
