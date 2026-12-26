import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 780 obf: bootstrap.qv.a
// 780 obf: bootstrap.qv
export class class_148 {
    private constructor() {}

    // 780 obf: bootstrap.qv._lis
    static method_160(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'uniform vec4 _ch;\n';
        var1 += 'uniform vec3 _cj;\n';
        var1 += 'uniform vec3 _cl;\n';
        var1 += 'uniform vec3 _cn;\n';
        var1 += 'uniform vec4 _co;\n';
        return var1;
    }

    // 780 obf: bootstrap.qv._liu
    static method_161(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'varying vec3 _qx;\n';
        var1 += 'varying vec3 _qy;\n';
        return var1;
    }

    // 780 obf: bootstrap.qv._liw
    static method_162(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'float _qz(float _ra) {\n';
        var1 += '	return 1.0 + (_ra * _ra);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'float _rb(float _ra, vec4 _rc) {\n';
        var1 += '	float _re = inversesqrt(_rc.z - _rc.w * _ra);\n';
        var1 += '	return _rc.y * (_re * _re * _re);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _rh(float _rg, vec3 _ri) {\n';
        var1 += '	return vec3(exp(-_ri * _rg).x);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _rk(vec3 _rl, vec3 _rn, vec3 _ro, vec3 _rq, vec3 _rs, vec3 _ru, vec4 _rv) {\n';
        var1 += '	float _ra=dot(_rn, _ro);\n';
        var1 += '	float _rx=_qz(_ra);\n';
        var1 += '	float _ry=_rb(_ra, _rv);\n';
        var1 += '	//Not using _rx will make that scattering look the same in all directions\n';
        var1 += '	vec3 _rz=_rq * (1.0 - _rl.xyz) * (/*_rs * _rx + _ru **/ _ry);\n';
        var1 += '	return _rz;\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'void ComputeInOutScattering(vec3 _ig, float _pp, vec3 _sa, out vec3 _sc, out vec3 _rz) {\n';
        var1 += '	vec3 _sd=normalize(_ig);\n';
        var1 += '	\n';
        var1 += '	_sc=_rh(_pp, _cn);\n';
        var1 += '	_rz=_rk(_sc, _sd, _sa, _ch.xyz, _cj, _cl, _co);\n';
        var1 += '}\n\n';
        return var1;
    }

    // 780 obf: bootstrap.qv._lix
    static method_163(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'vec3 _se(vec3 _id, vec3 _ih, vec3 _rz) {\n';
        var1 += '	return vec3(_id*_ih+_rz);\n';
        var1 += '}\n\n';
        return var1;
    }
}
