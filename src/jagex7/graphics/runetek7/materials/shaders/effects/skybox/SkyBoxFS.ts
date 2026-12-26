import type { EffectList } from '../../../../effects/EffectList';
import { class_2 } from '../../../../../../unidentified/class_2';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 831 obf: bootstrap.blz.a
// 831 obf: bootstrap.blz
export class SkyBoxFS {
    private constructor() {}

    // 831 obf: bootstrap.blz._nj
    static method_347(): string {
        {
            return '';
        }
    }

    // 831 obf: bootstrap.blz._nv
    static getSource(arg0: EffectList): string {
        let var1 = 'precision mediump float;\n\nvarying vec3 _in;\n\n';
        if (arg0.isEnabled(EffectType.field_658)) {
            var1 += 'varying vec3 _ip;\nuniform vec3 _fg;\nuniform vec3 _o;\n';
        }
        var1 += 'uniform samplerCube _do;\nuniform samplerCube _dq;\nuniform bool _dt;\nuniform bool _du;\nuniform float _dr;\n';
        if (arg0.isEnabled(EffectType.field_658)) {
            var1 += class_2.method_341(arg0);
        }
        if (arg0.isEnabled(EffectType.field_658)) {
            var1 += class_2.method_343(arg0);
            var1 += class_2.method_344(arg0);
        }
        var1 +=
            '\nvoid main(void) {\n	vec3 _ir=normalize(_in);\n	vec4 _is=textureCube(_do,_ir,0.0);\n	vec4 _iu=textureCube(_dq,_ir,0.0);\n	if (!_dt) {\n		_is=vec4(_iu.xyz,0.0);\n	}\n	if (!_du) {\n		_iu=vec4(_is.xyz,0.0);\n	}\n	vec4 _iv=mix(_is,_iu,_dr);\n';
        if (arg0.isEnabled(EffectType.field_658)) {
            var1 +=
                '	const vec3 _iw=vec3(0.0, 1.0, 0.0);\n	vec3 _iy=_ip-_fg;\n	vec3 _iz, _sx;\n	//Compute cosine between world up and world pos view vector.\n	//Subtracting 1.0 from the cosine gives us the sine (_nl.e. height).\n	float _jb=1.0-max(0.0, dot(_iw, normalize(_iy)));\n	_jb=max(0.0, pow(_jb, _ck.w));\n	ComputeInOutScattering(_iy, length(_iy), _o, _iz, _sx);\n	vec3 _jc=_tc(_iv.xyz, _iz, _sx)*_jb;\n	_iv.xyz=mix(_iv.xyz, _jc, _jb);\n';
        }
        var1 += '	gl_FragColor=_iv;\n';
        var1 += '}\n';
        return var1;
    }

    // 831 obf: bootstrap.blz._oa
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_658)) {
            var1.push(ShaderElement.field_794);
            var1.push(ShaderElement.field_716);
        }
        var1.push(ShaderElement.field_766);
        var1.push(ShaderElement.field_767);
        var1.push(ShaderElement.field_769);
        var1.push(ShaderElement.field_770);
        var1.push(ShaderElement.field_768);
        if (arg0.isEnabled(EffectType.field_658)) {
            var1.push(ShaderElement.field_748);
            var1.push(ShaderElement.field_749);
            var1.push(ShaderElement.field_750);
            var1.push(ShaderElement.field_751);
            var1.push(ShaderElement.field_752);
        }
        return var1;
    }
}
