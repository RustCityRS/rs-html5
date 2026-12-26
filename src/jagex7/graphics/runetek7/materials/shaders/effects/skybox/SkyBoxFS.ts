import type { EffectList } from '../../../../effects/EffectList';
import { class_75 } from '../../../../../../unidentified/class_75';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 822 obf: bootstrap.bxu.a
// 822 obf: bootstrap.bxu
export class SkyBoxFS {
    private constructor() {}

    // 822 obf: bootstrap.bxu._nc
    static method_214(): string {
        {
            return '';
        }
    }

    // 822 obf: bootstrap.bxu._ng
    static getSource(arg0: EffectList): string {
        let var1 = 'precision mediump float;\n\nvarying vec3 _hv;\nvarying vec3 _hw;\n\n';
        if (arg0.isEnabled(EffectType.field_149)) {
            var1 += 'uniform vec3 _ex;\nuniform vec3 _m;\n';
        }
        var1 += 'uniform samplerCube _dg;\nuniform samplerCube _dh;\nuniform bool _dk;\nuniform bool _dl;\nuniform float _dj;\n';
        if (arg0.isEnabled(EffectType.field_149)) {
            var1 += class_75.method_220(arg0);
        }
        if (arg0.isEnabled(EffectType.field_149)) {
            var1 += class_75.method_222(arg0);
            var1 += class_75.method_223(arg0);
        }
        var1 +=
            '\nvoid main(void) {\n	vec3 _hy=normalize(_hv);\n	vec4 _hz=textureCube(_dg,_hy,0.0);\n	vec4 _ia=textureCube(_dh,_hy,0.0);\n	if (!_dk) {\n		_hz=vec4(_ia.xyz,0.0);\n	}\n	if (!_dl) {\n		_ia=vec4(_hz.xyz,0.0);\n	}\n	vec4 _ib=mix(_hz,_ia,_dj);\n';
        if (arg0.isEnabled(EffectType.field_149)) {
            var1 +=
                '	const vec3 _id=vec3(0.0, 1.0, 0.0);\n	vec3 _ie=_hw-_ex;\n	vec3 _if, _sc;\n	//Compute cosine between world up and world pos view vector.\n	//Subtracting 1.0 from the cosine gives us the sine (_mu.e. height).\n	float _ih=1.0-max(0.0, dot(_id, normalize(_ie)));\n	_ih=max(0.0, pow(_ih, _cg.w));\n	ComputeInOutScattering(_ie, length(_ie), _m, _if, _sc);\n	vec3 _ij=_sj(_ib.xyz, _if, _sc)*_ih;\n	_ib.xyz=mix(_ib.xyz, _ij, _ih);\n';
        }
        var1 += '	gl_FragColor=_ib;\n';
        var1 += '}\n';
        return var1;
    }

    // 822 obf: bootstrap.bxu._ni
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_149)) {
            var1.push(ShaderElement.field_329);
            var1.push(ShaderElement.field_251);
        }
        var1.push(ShaderElement.field_301);
        var1.push(ShaderElement.field_302);
        var1.push(ShaderElement.field_304);
        var1.push(ShaderElement.field_305);
        var1.push(ShaderElement.field_303);
        if (arg0.isEnabled(EffectType.field_149)) {
            var1.push(ShaderElement.field_283);
            var1.push(ShaderElement.field_284);
            var1.push(ShaderElement.field_285);
            var1.push(ShaderElement.field_286);
            var1.push(ShaderElement.field_287);
        }
        return var1;
    }
}
