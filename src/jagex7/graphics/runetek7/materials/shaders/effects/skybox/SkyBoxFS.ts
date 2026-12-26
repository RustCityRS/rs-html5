import type { EffectList } from '../../../../effects/EffectList';
import { class_7 } from '../../../../../../unidentified/class_7';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 855 obf: bootstrap.jd.a
// 855 obf: bootstrap.jd
export class SkyBoxFS {
    private constructor() {}

    // 855 obf: bootstrap.jd._ni
    static method_357(): string {
        {
            return '';
        }
    }

    // 855 obf: bootstrap.jd._nk
    static getSource(arg0: EffectList): string {
        let var1 = 'precision mediump float;\n\nvarying vec3 _ih;\n\n';
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 += 'varying vec3 _ij;\nuniform vec3 _fh;\nuniform vec3 _n;\n';
        }
        var1 += 'uniform samplerCube _dp;\nuniform samplerCube _dr;\nuniform bool _du;\nuniform bool _dv;\nuniform float _dt;\n';
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 += class_7.method_364(arg0);
        }
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 += class_7.method_366(arg0);
            var1 += class_7.method_367(arg0);
        }
        var1 +=
            '\nvoid main(void) {\n	vec3 _il=normalize(_ih);\n	vec4 _in=textureCube(_dp,_il,0.0);\n	vec4 _io=textureCube(_dr,_il,0.0);\n	if (!_du) {\n		_in=vec4(_io.xyz,0.0);\n	}\n	if (!_dv) {\n		_io=vec4(_in.xyz,0.0);\n	}\n	vec4 _ip=mix(_in,_io,_dt);\n';
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 +=
                '	const vec3 _iq=vec3(0.0, 1.0, 0.0);\n	vec3 _is=_ij-_fh;\n	vec3 _it, _sk;\n	//Compute cosine between world up and world pos view vector.\n	//Subtracting 1.0 from the cosine gives us the sine (_nd.e. height).\n	float _iu=1.0-max(0.0, dot(_iq, normalize(_is)));\n	_iu=max(0.0, pow(_iu, _cl.w));\n	ComputeInOutScattering(_is, length(_is), _n, _it, _sk);\n	vec3 _iv=_sr(_ip.xyz, _it, _sk)*_iu;\n	_ip.xyz=mix(_ip.xyz, _iv, _iu);\n';
        }
        var1 += '	gl_FragColor=_ip;\n';
        var1 += '}\n';
        return var1;
    }

    // 855 obf: bootstrap.jd._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_650)) {
            var1.push(ShaderElement.field_257);
            var1.push(ShaderElement.field_179);
        }
        var1.push(ShaderElement.field_229);
        var1.push(ShaderElement.field_230);
        var1.push(ShaderElement.field_232);
        var1.push(ShaderElement.field_233);
        var1.push(ShaderElement.field_231);
        if (arg0.isEnabled(EffectType.field_650)) {
            var1.push(ShaderElement.field_211);
            var1.push(ShaderElement.field_212);
            var1.push(ShaderElement.field_213);
            var1.push(ShaderElement.field_214);
            var1.push(ShaderElement.field_215);
        }
        return var1;
    }
}
