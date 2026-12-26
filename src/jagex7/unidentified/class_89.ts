import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 854 obf: bootstrap.fu.a
// 854 obf: bootstrap.fu
export class class_89 {
    private constructor() {}

    // 854 obf: bootstrap.fu._lwo
    static method_237(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'uniform vec4 _ch;\n';
        var1 += 'uniform vec3 _cj;\n';
        var1 += 'uniform vec3 _cl;\n';
        var1 += 'uniform vec3 _cm;\n';
        var1 += 'uniform vec4 _co;\n';
        return var1;
    }

    // 854 obf: bootstrap.fu._lwq
    static method_238(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'varying vec3 _rl;\n';
        var1 += 'varying vec3 _rn;\n';
        return var1;
    }

    // 854 obf: bootstrap.fu._lwr
    static method_239(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'float _rp(float _rq) {\n';
        var1 += '	return 1.0 + (_rq * _rq);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'float _rr(float _rq, vec4 _rt) {\n';
        var1 += '	float _rv = inversesqrt(_rt.z - _rt.w * _rq);\n';
        var1 += '	return _rt.y * (_rv * _rv * _rv);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _ry(float _rx, vec3 _rz) {\n';
        var1 += '	return vec3(exp(-_rz * _rx).x);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _sb(vec3 _sc, vec3 _se, vec3 _sg, vec3 _sh, vec3 _si, vec3 _sk, vec4 _sl) {\n';
        var1 += '	float _rq=dot(_se, _sg);\n';
        var1 += '	float _sn=_rp(_rq);\n';
        var1 += '	float _sp=_rr(_rq, _sl);\n';
        var1 += '	//Not using _sn will make that scattering look the same in all directions\n';
        var1 += '	vec3 _sq=_sh * (1.0 - _sc.xyz) * (/*_si * _sn + _sk **/ _sp);\n';
        var1 += '	return _sq;\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'void ComputeInOutScattering(vec3 _io, float _pv, vec3 _ss, out vec3 _st, out vec3 _sq) {\n';
        var1 += '	vec3 _su=normalize(_io);\n';
        var1 += '	\n';
        var1 += '	_st=_ry(_pv, _cm);\n';
        var1 += '	_sq=_sb(_st, _su, _ss, _ch.xyz, _cj, _cl, _co);\n';
        var1 += '}\n\n';
        return var1;
    }

    // 854 obf: bootstrap.fu._lwt
    static method_240(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'vec3 _sv(vec3 _ik, vec3 _ip, vec3 _sq) {\n';
        var1 += '	return vec3(_ik*_ip+_sq);\n';
        var1 += '}\n\n';
        return var1;
    }
}
