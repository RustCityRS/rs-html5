import type { EffectList } from '../../../../effects/EffectList';
import { class_151 } from '../../../../../../unidentified/class_151';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 783 obf: bootstrap.bwf.a
// 783 obf: bootstrap.bwf
export class SkyBoxFS {
    private constructor() {}

    // 783 obf: bootstrap.bwf._mw
    static method_201(): string {
        {
            return '';
        }
    }

    // 783 obf: bootstrap.bwf._mz
    static getSource(arg0: EffectList): string {
        let var1 = 'precision mediump float;\n\nvarying vec3 _ig;\nvarying vec3 _ih;\n\n';
        if (arg0.isEnabled(EffectType.field_382)) {
            var1 += 'uniform vec3 _fe;\nuniform vec3 _q;\n';
        }
        var1 += 'uniform samplerCube _ds;\nuniform samplerCube _dt;\nuniform bool _dv;\nuniform bool _dx;\nuniform float _du;\n';
        if (arg0.isEnabled(EffectType.field_382)) {
            var1 += class_151.method_669(arg0);
        }
        if (arg0.isEnabled(EffectType.field_382)) {
            var1 += class_151.method_671(arg0);
            var1 += class_151.method_672(arg0);
        }
        var1 +=
            '\nvoid main(void) {\n	vec3 _ii=normalize(_ig);\n	vec4 _ij=textureCube(_ds,_ii,0.0);\n	vec4 _ik=textureCube(_dt,_ii,0.0);\n	if (!_dv) {\n		_ij=vec4(_ik.xyz,0.0);\n	}\n	if (!_dx) {\n		_ik=vec4(_ij.xyz,0.0);\n	}\n	vec4 _il=mix(_ij,_ik,_du);\n';
        if (arg0.isEnabled(EffectType.field_382)) {
            var1 +=
                '	const vec3 _in=vec3(0.0, 1.0, 0.0);\n	vec3 _ip=_ih-_fe;\n	vec3 _iq, _sn;\n	//Compute cosine between world up and world pos view vector.\n	//Subtracting 1.0 from the cosine gives us the sine (_nf.e. height).\n	float _is=1.0-max(0.0, dot(_in, normalize(_ip)));\n	_is=max(0.0, pow(_is, _cm.w));\n	ComputeInOutScattering(_ip, length(_ip), _q, _iq, _sn);\n	vec3 _it=_sr(_il.xyz, _iq, _sn)*_is;\n	_il.xyz=mix(_il.xyz, _it, _is);\n';
        }
        var1 += '	gl_FragColor=_il;\n';
        var1 += '}\n';
        return var1;
    }

    // 783 obf: bootstrap.bwf._nf
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_382)) {
            var1.push(ShaderElement.field_315);
            var1.push(ShaderElement.field_237);
        }
        var1.push(ShaderElement.field_287);
        var1.push(ShaderElement.field_288);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_291);
        var1.push(ShaderElement.field_289);
        if (arg0.isEnabled(EffectType.field_382)) {
            var1.push(ShaderElement.field_269);
            var1.push(ShaderElement.field_270);
            var1.push(ShaderElement.field_271);
            var1.push(ShaderElement.field_272);
            var1.push(ShaderElement.field_273);
        }
        return var1;
    }
}
