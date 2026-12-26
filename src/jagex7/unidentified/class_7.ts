import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 855 obf: bootstrap.bcy.a
// 855 obf: bootstrap.bcy
export class class_7 {
    private constructor() {}

    // 855 obf: bootstrap.bcy._lwk
    static method_364(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'uniform vec4 _cl;\n';
        var1 += 'uniform vec3 _cm;\n';
        var1 += 'uniform vec3 _co;\n';
        var1 += 'uniform vec3 _cq;\n';
        var1 += 'uniform vec4 _cs;\n';
        return var1;
    }

    // 855 obf: bootstrap.bcy._lwm
    static method_365(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'varying vec3 _re;\n';
        var1 += 'varying vec3 _rf;\n';
        return var1;
    }

    // 855 obf: bootstrap.bcy._lwn
    static method_366(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'float _rh(float _rj) {\n';
        var1 += '	return 1.0 + (_rj * _rj);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'float _rk(float _rj, vec4 _rm) {\n';
        var1 += '	float _ro = inversesqrt(_rm.z - _rm.w * _rj);\n';
        var1 += '	return _rm.y * (_ro * _ro * _ro);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _rr(float _rq, vec3 _rt) {\n';
        var1 += '	return vec3(exp(-_rt * _rq).x);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _ru(vec3 _rw, vec3 _rx, vec3 _ry, vec3 _sa, vec3 _sc, vec3 _se, vec4 _sg) {\n';
        var1 += '	float _rj=dot(_rx, _ry);\n';
        var1 += '	float _sh=_rh(_rj);\n';
        var1 += '	float _sj=_rk(_rj, _sg);\n';
        var1 += '	//Not using _sh will make that scattering look the same in all directions\n';
        var1 += '	vec3 _sk=_sa * (1.0 - _rw.xyz) * (/*_sc * _sh + _se **/ _sj);\n';
        var1 += '	return _sk;\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'void ComputeInOutScattering(vec3 _is, float _pv, vec3 _sm, out vec3 _so, out vec3 _sk) {\n';
        var1 += '	vec3 _sp=normalize(_is);\n';
        var1 += '	\n';
        var1 += '	_so=_rr(_pv, _cq);\n';
        var1 += '	_sk=_ru(_so, _sp, _sm, _cl.xyz, _cm, _co, _cs);\n';
        var1 += '}\n\n';
        return var1;
    }

    // 855 obf: bootstrap.bcy._lwp
    static method_367(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'vec3 _sr(vec3 _ip, vec3 _it, vec3 _sk) {\n';
        var1 += '	return vec3(_ip*_it+_sk);\n';
        var1 += '}\n\n';
        return var1;
    }
}
